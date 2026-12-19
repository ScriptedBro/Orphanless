# Orphanless

The deposit inbox for Stellar smart accounts.

One treasury contract. Unlimited customer deposit addresses. Every deposit
credited to the right customer, and bare deposits rescued safely instead of
sitting in support.

## Status

Scaffold created 19 December 2026 for Stellar Hacks: Full Orbit.
Submission closes Tuesday 29 December 2026 at 21:00 WAT.

This repository is a scaffold with documentation, contract source, service
boundaries and a day one spike checklist. It is not yet a working product.
Nothing here has been deployed, and no contract ID or transaction hash exists
yet. Those fields stay empty until the testnet spike passes.

| Item | Value |
| --- | --- |
| Network target | Stellar testnet first |
| Treasury contract ID | Not deployed yet |
| Demo URL | Not deployed yet |
| Demo video | Not recorded yet |

## The problem

Operators who take Stellar deposits for many customers, such as exchanges,
ramps, custodial apps and payment platforms, have three recurring pains.

1. Attribution. A deposit arrives and the operator must work out which
   customer it belongs to. Memo based flows break when a sender forgets the
   memo, uses the wrong memo, or sends from a wallet that cannot attach one.
2. Orphans. A payment to the pooled address with no usable identifier still
   succeeds on chain. The money is in the treasury, but nobody can be credited
   safely, so it sits in a manual recovery queue.
3. Reconciliation. Support, finance and engineering each hold a partial view.
   Proving that treasury balance equals customer subbalances plus unresolved
   orphans takes manual work, and customers cannot verify their own inclusion
   in the total.

## The product

Orphanless is software an operator runs with its own treasury keys. It is not
a custody service for other businesses, and Freddie never holds customer
funds for anyone else. The operator keeps its keys, its compliance duties and
its customer relationship. Orphanless provides the deposit operations layer.

Core flow:

1. The operator creates a customer. Orphanless returns a W address, the
   Protocol 30 muxed contract address form that carries a 64 bit customer ID
   against one treasury contract, plus a classic M address fallback for
   senders whose wallet or exchange cannot pay a W address yet.
2. A deposit to the W address lands in the treasury contract. The transfer
   event records the customer ID, so the indexer credits the correct internal
   subbalance without trusting a sender supplied memo.
3. A deposit to the plain contract address, or carrying an unknown customer
   ID, enters the orphan queue instead of being credited to anyone.
4. To rescue an orphan, the sender supplies the transaction hash and signs a
   challenge with the sending wallet. Orphanless verifies source, amount,
   asset and destination from chain data.
5. A verified orphan is credited to the intended customer, or refunded only to
   the original source by default. Claims from another pooled exchange account
   go to manual review, because an automatic refund to a pooled source could
   orphan the money again.
6. A Soroban claim registry records every resolved orphan transaction, so the
   same deposit cannot be claimed twice after a backend restart or an operator
   change.
7. The reconciliation view compares treasury contract balance with total
   customer subbalances plus unresolved orphans. A Merkle sum root of
   subbalances can be anchored in the contract so a customer can verify
   inclusion in a published snapshot total without seeing other balances.

## What is in this repo

```text
contracts/treasury   Soroban treasury support contract and claim registry
apps/api             Customer creation, subbalances, orphan claims, webhooks
apps/indexer         RPC event watcher with idempotent crediting
apps/web             Operator dashboard and customer claim page
packages/stellar     W address handling, event parsing, claim verification
docs                 Architecture, security, prior art, demo and build plan
scripts              Day one spike checklist and operational scripts
```

## Documentation

Start here, in this order:

1. [Architecture](docs/architecture.md) for components, data flow and data rules.
2. [Security and limits](docs/security-and-limits.md) for trust model, abuse
   cases and honest limitations.
3. [Prior art](docs/prior-art.md) for what already exists and the exact gap.
4. [API](docs/api.md) for the planned operator API and webhook events.
5. [Demo script](docs/demo-script.md) for the ninety second judge demo.
6. [Build plan](docs/build-plan.md) for the ten day order of work and cut list.
7. [Runbook](docs/runbook.md) for spike, deployment and submission checks.

## Day one spike

Before building anything else, prove the riskiest assumption on testnet:

1. Deploy a minimal treasury contract.
2. Create two W addresses from it with customer IDs 1001 and 1002.
3. Send a test asset through the Stellar Asset Contract transfer to the first
   W address.
4. Read the transfer event back through RPC and confirm the customer ID is
   present and correct.
5. Send to the plain contract address and confirm it arrives with no customer
   ID.

If step 4 fails, stop and rethink the same day. Everything else depends on
that event. Full checklist: [scripts/day-one-spike.md](scripts/day-one-spike.md).

## Honest position

Orphanless is not the first deposit tool on Stellar, and this README does not
claim otherwise. Octo already provides per customer deposit addresses using
classic M addresses with memo fallback. Velo already covers invoicing and
reconciliation using memo IDs or M destinations. SendAm has publicly planned
a Protocol 30 W address deposit router. Proof of control orphan recovery is
already an established manual process elsewhere.

The gap Orphanless targets is narrower: W address deposits into one smart
account treasury, M address fallback into the same subledger, sender signed
orphan rescue, an on chain double claim registry, treasury reconciliation and
customer inclusion proofs in one operator product. See
[docs/prior-art.md](docs/prior-art.md) for the full comparison and sources.

## Safety rules baked into the design

- Every credit is keyed by transaction hash plus event index, so an indexer
  restart can never credit twice.
- An orphan can be claimed once, enforced in the contract registry, not only
  in the database.
- Refunds go back to the original source by default.
- Pooled exchange sources go to manual review.
- The operator runs the software with its own treasury keys.
- The Merkle root is a snapshot inclusion proof. It is not sold as a complete
  solvency guarantee.

## Licence

MIT. See [LICENSE](LICENSE).
