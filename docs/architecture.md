# Orphanless architecture

## Goal

Give an operator one treasury contract, unlimited customer deposit addresses,
automatic attribution, safe orphan rescue and a reconciliation view that
agrees to the stroop.

## Components

### Treasury contract

Soroban contract in `contracts/treasury`. Responsibilities:

- Hold the operator treasury balance for supported Stellar Asset Contract
  tokens. Deposits to W addresses derived from this contract land here.
- Record resolved orphan claims in an on chain registry keyed by transaction
  hash, so a claim cannot be replayed after a backend restart or operator
  change.
- Anchor Merkle sum roots of customer subbalances for snapshot inclusion
  proofs.
- Emit events for claim registration and root anchoring.

The contract does not decide who a deposit belongs to. Attribution lives in
the indexer and API, where customer records exist. The contract is the
tamper evident record for claims and roots, plus the treasury itself.

### Indexer

Service in `apps/indexer`. Responsibilities:

- Watch transfer events for the treasury contract through Stellar RPC.
- Parse the customer ID recorded in each W address transfer event.
- Credit the matching customer subbalance exactly once.
- Route deposits with no ID, or an unknown ID, to the orphan queue.
- Watch classic M address fallback deposits through Horizon and credit the
  same subledger.
- Persist a cursor so restarts resume without gaps or double credits.

### API

Service in `apps/api`. Responsibilities:

- Create customers and return W and M deposit addresses.
- Serve subbalances, deposit history and orphan queue state.
- Run the orphan claim flow: challenge issuance, signature verification,
  chain data verification, credit or refund decision, registry write.
- Send signed webhooks for deposit credited and orphan received events.
- Serve reconciliation totals and customer inclusion proofs.

### Web

App in `apps/web`. Responsibilities:

- Operator dashboard: customers, deposits, orphan queue, reconciliation.
- Customer claim page: enter transaction hash, sign challenge, see outcome.
- Demo seed view for judges.

### Shared Stellar package

Library in `packages/stellar`. Responsibilities:

- W address encoding and decoding, verified against the day one spike.
- M address encoding and decoding for the fallback route.
- Transfer event parsing.
- Claim challenge construction and signature verification.
- Amount handling in integer minor units only. No floating point money.

## Data flow

### Attributed deposit

1. Sender pays customer W address.
2. Token transfer lands in treasury contract. Event carries customer ID.
3. Indexer reads event, checks idempotency key of transaction hash plus event
   index.
4. Indexer credits customer subbalance and records deposit.
5. API fires signed webhook to operator system.

### Fallback deposit

1. Sender pays customer M address into the operator classic account.
2. Indexer reads Horizon payment, resolves muxed ID to customer.
3. Same idempotent credit path as the W route, same subledger.

### Orphan deposit

1. Sender pays plain contract address, or an unknown customer ID.
2. Indexer records orphan with source, amount, asset, transaction hash and
   ledger. No customer is credited.
3. Webhook notifies operator that an orphan arrived.

### Orphan rescue

1. Sender opens claim page and enters transaction hash.
2. API loads orphan record and chain transaction. It checks destination,
   amount, asset and source match the orphan record.
3. API issues a challenge naming the transaction hash, intended customer and
   expiry. Sender signs with the sending wallet.
4. API verifies signature against the source account.
5. If source looks like a pooled exchange account, claim goes to manual
   review instead of automatic credit or refund.
6. API writes claim to Soroban registry. If registry says already claimed,
   stop. No second credit, ever.
7. API credits intended customer, or refunds original source, and marks
   orphan resolved with the registry transaction hash attached.

### Reconciliation

1. Read treasury contract balance per asset.
2. Sum customer subbalances per asset.
3. Sum unresolved orphans per asset.
4. Check balance equals subbalances plus orphans. Any difference is a red
   flag with drill down to the deposits that do not agree.
5. Optionally anchor Merkle sum root of subbalances and serve inclusion
   proofs to customers.

## Data rules

- Money is integer minor units everywhere. Stellar assets use seven decimals.
- Every credit has a unique idempotency key: transaction hash plus event
  index for contract events, transaction hash plus operation index for classic
  payments.
- Customer IDs are 64 bit, allocated by the operator database, never reused.
  ID zero is reserved and treated as unattributed.
- Orphan records are append only. Resolution adds fields, never rewrites the
  original deposit facts.
- Claim registry writes happen before crediting. Registry rejection means no
  credit.
- Webhook payloads are signed and carry an event ID for operator side
  deduplication.
- Secrets never enter the repo. Operator keys live in environment or a secret
  manager. See `.env.example` for names only.

## Trust boundaries

- Operator keys control the treasury. Orphanless software must be deployed by
  the operator, not run as a shared custody service.
- Indexer and API are trusted for attribution, but every credit points back
  to a chain transaction a third party can verify.
- Claim registry and anchored roots are public and verifiable without trusting
  the operator database.
- Inclusion proofs show a customer was in a published snapshot total. They do
  not prove the operator has no other liabilities. See
  [security-and-limits.md](security-and-limits.md).

## Open technical questions for the spike

1. Exact transfer event shape for W address deposits on current testnet,
   including where the customer ID appears.
2. Which wallets and SDK versions encode and accept W addresses today.
3. RPC event retention window and cursor strategy for the indexer.
4. Whether the treasury contract needs a receive hook, or plain token
   transfers plus events are enough.
5. Claim registry storage cost and TTL handling for long lived claim records.
