# Runbook

## Local scaffold check

From the repository root:

```bash
find . -type f | sort
```

Confirm README, docs, contract source, app stubs and shared package exist.
The scaffold does not yet install or run a full stack. Run instructions become
executable commands as each component lands, and this page is updated in the
same commit.

## Day one spike

Follow [../scripts/day-one-spike.md](../scripts/day-one-spike.md). Record
results in the spike log section below before building further.

### Spike log

| Date | Check | Result | Evidence |
| --- | --- | --- | --- |
| Pending | W address deposit event carries customer ID | Not run yet | |
| Pending | Plain contract deposit arrives with no ID | Not run yet | |
| Pending | Wallet or script can send to W address | Not run yet | |
| Pending | Claim registry rejects repeat claim | Not run yet | |

## Testnet deployment checklist

1. Fund deployer account on testnet.
2. Build treasury contract Wasm.
3. Deploy contract, record contract ID in README.
4. Initialise contract with operator admin address.
5. Create seeded customers 1001 and 1002.
6. Run attributed deposit, orphan deposit, claim and repeat claim.
7. Record every transaction hash in README evidence table.
8. Anchor first Merkle root if in scope, record root and transaction hash.

## Operations

- Indexer cursor and last processed ledger visible in dashboard.
- Reconciliation difference alert goes to operator webhook and dashboard.
- Orphan queue age visible. Old orphans are support pain, surface them.
- Claim registry writes monitored. Registry failure blocks crediting by
  design, never bypass it to make a demo look smooth.
- Keys rotated if any secret appears in logs, screenshots or repo history.

## Submission checklist

- Repository public and open source.
- README clear, run instructions tested from a clean clone.
- Contract IDs and transaction hashes verifiable on testnet explorer.
- Demo video optional, linked if recorded.
- Prior art and limits pages linked from README.
- Submit well before Tuesday 29 December 2026 at 21:00 WAT.
