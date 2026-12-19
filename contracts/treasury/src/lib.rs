#![no_std]

//! Orphanless treasury support contract.
//!
//! The treasury balance itself arrives through Stellar Asset Contract token
//! transfers to W addresses derived from this contract. This contract adds
//! the two records that must survive backend restarts and operator changes:
//!
//! 1. A claim registry keyed by orphan transaction hash, so a resolved orphan
//!    can never be claimed twice.
//! 2. Anchored Merkle sum roots of customer subbalances, so customers can
//!    verify inclusion in a published snapshot total.
//!
//! Attribution decisions live in the indexer and API. This contract is the
//! tamper evident record, not the accounting brain.
//!
//! Status: scaffold source for the hackathon build. Compile, test and deploy
//! steps are tracked in docs/runbook.md and scripts/day-one-spike.md.

use soroban_sdk::{contract, contractimpl, contracttype, Address, BytesN, Env, Symbol};

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Claim(BytesN<32>),
    SnapshotRoot(u64),
    LatestSnapshot,
}

#[contracttype]
#[derive(Clone)]
pub struct ClaimRecord {
    pub customer_id: u64,
    pub amount: i128,
    pub asset: Address,
    pub resolved_ledger: u32,
}

#[contract]
pub struct OrphanlessTreasury;

#[contractimpl]
impl OrphanlessTreasury {
    /// Initialise once with the operator admin address.
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    /// Record a resolved orphan claim. Panics if the orphan transaction was
    /// already claimed, which is the double claim protection.
    pub fn register_claim(
        env: Env,
        orphan_tx_hash: BytesN<32>,
        customer_id: u64,
        amount: i128,
        asset: Address,
    ) {
        Self::require_admin(&env);
        if amount <= 0 {
            panic!("amount must be positive");
        }
        let key = DataKey::Claim(orphan_tx_hash.clone());
        if env.storage().persistent().has(&key) {
            panic!("orphan already claimed");
        }
        let record = ClaimRecord {
            customer_id,
            amount,
            asset,
            resolved_ledger: env.ledger().sequence(),
        };
        env.storage().persistent().set(&key, &record);
        env.events().publish(
            (Symbol::new(&env, "claim_registered"), orphan_tx_hash),
            (customer_id, amount),
        );
    }

    /// Read a claim record. Returns None when the orphan is unresolved.
    pub fn get_claim(env: Env, orphan_tx_hash: BytesN<32>) -> Option<ClaimRecord> {
        env.storage()
            .persistent()
            .get(&DataKey::Claim(orphan_tx_hash))
    }

    /// Anchor a Merkle sum root for a subbalance snapshot.
    pub fn anchor_root(env: Env, snapshot_id: u64, root: BytesN<32>) {
        Self::require_admin(&env);
        let key = DataKey::SnapshotRoot(snapshot_id);
        if env.storage().persistent().has(&key) {
            panic!("snapshot already anchored");
        }
        env.storage().persistent().set(&key, &root);
        env.storage()
            .instance()
            .set(&DataKey::LatestSnapshot, &snapshot_id);
        env.events()
            .publish((Symbol::new(&env, "root_anchored"), snapshot_id), root);
    }

    /// Read an anchored snapshot root.
    pub fn get_root(env: Env, snapshot_id: u64) -> Option<BytesN<32>> {
        env.storage()
            .persistent()
            .get(&DataKey::SnapshotRoot(snapshot_id))
    }

    /// Latest anchored snapshot ID, or zero when none exists.
    pub fn latest_snapshot(env: Env) -> u64 {
        env.storage()
            .instance()
            .get(&DataKey::LatestSnapshot)
            .unwrap_or(0)
    }

    fn require_admin(env: &Env) {
        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized");
        admin.require_auth();
    }
}
