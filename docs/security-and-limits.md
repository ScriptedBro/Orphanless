# Security and limits

This page states the trust model plainly. Judges and operators should not
have to guess what Orphanless does and does not guarantee.

## What Orphanless is

Software an operator runs with its own treasury keys. The operator holds the
funds, owns compliance, and answers to its customers. Orphanless provides
deposit attribution, orphan rescue workflow, reconciliation and proofs.

## What Orphanless is not

- Not a custodian for other businesses.
- Not an escrow product.
- Not a solvency guarantee.
- Not a replacement for the operator accounting system, KYC process or legal
  obligations.

## Threats and mitigations

### Double credit after indexer restart

Risk: indexer replays events and credits a customer twice.
Mitigation: unique idempotency key per credit, transaction hash plus event
index, enforced by a database unique constraint. Replay becomes a no op.

### Double orphan claim

Risk: same orphan claimed twice, including after a backend restart, database
restore or operator change.
Mitigation: claim is written to the Soroban registry before crediting.
Registry keyed by orphan transaction hash. Second claim is rejected on chain.

### Claim by someone who did not send the deposit

Risk: attacker finds an orphan transaction hash on a public explorer and tries
to claim it to their own customer account.
Mitigation: claimant must sign a challenge with the sending wallet. API
verifies signature, source account, amount, asset and destination against
chain data before any credit.

### Refund to a pooled exchange account

Risk: orphan came from an exchange omnibus account. Automatic refund returns
money to the pool with no customer attribution, orphaning it again, and an
automatic credit could reward the wrong claimant.
Mitigation: pooled sources go to manual review. Operator verifies with the
exchange or the customer through support channels before resolving.

### Wrong customer ID

Risk: deposit carries an ID that does not exist, was retired, or belongs to a
different operator environment.
Mitigation: unknown IDs enter the orphan queue. Nothing is credited on a
guess. Customer IDs are never reused.

### Operator database tampering

Risk: operator or attacker edits subbalances to hide a shortfall.
Mitigation: every credit references a public chain transaction. Reconciliation
compares contract balance with subbalances plus orphans. Anchored Merkle sum
roots let customers check inclusion in a published total. A customer omitted
from a snapshot can prove the omission against the anchored root, provided
they check.

### Webhook forgery and replay

Risk: fake deposit credited webhook tricks the operator system into releasing
goods or balance.
Mitigation: webhooks are signed, carry event IDs and timestamps, and operator
systems should deduplicate by event ID and reject stale timestamps.

### Key compromise

Risk: treasury keys leak and funds move.
Mitigation: keys never enter the repo, logs or frontend. Production deployment
should use a secret manager, separate hot and cold treasury arrangements, and
multisig or policy controls appropriate to the operator. The hackathon demo
uses testnet keys only.

### RPC gaps and event retention

Risk: indexer misses events during downtime beyond RPC retention.
Mitigation: persistent cursor, gap detection by ledger sequence, and a
backfill path from archive data before crediting resumes. Reconciliation must
flag unexplained differences instead of hiding them.

## Honest limits

- W address support is new. Some wallets and exchanges may reject W addresses
  in validation today. The M address fallback exists for that reason, and the
  demo sends from a wallet or script under our control.
- The Merkle root is a snapshot inclusion proof. It shows a balance was inside
  a published total at a point in time. It does not prove there are no other
  liabilities, and it only helps customers who actually check.
- Orphan rescue proves control of the sending wallet. It does not prove legal
  ownership in every dispute, especially for pooled sources. Manual review
  remains necessary.
- Attribution is only as good as the indexer. Chain data is the source of
  truth, and reconciliation exists to catch indexer mistakes.
- Claim registry records need TTL care so resolved claims stay provable.
  Storage rent and archival behaviour must be handled in production.
- Testnet demo assets have no value. Mainnet use needs operator legal,
  compliance and custody review that a hackathon build cannot provide.

## Demo safety

- Testnet only for the hackathon submission.
- No real customer funds, no real customer data, seeded demo customers only.
- Contract IDs and transaction hashes published in the README once deployed.
- Mocked pieces labelled as mocked in the UI and README.
