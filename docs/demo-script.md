# Demo script

Target length ninety seconds. Seed data creates two customers and one orphan
so judges see value without setup.

## Before recording

- Testnet treasury contract deployed. Contract ID in README.
- Two seeded customers with W and M addresses visible.
- Sender wallet funded with test asset.
- Indexer running, dashboard open on reconciliation.
- Explorer tabs ready for the deposit, orphan and claim transactions.

## Script

1. Create two customers. Show two different W addresses derived from one
   treasury contract. Say: one contract, unlimited customer deposit
   addresses, no reserve cost per customer.
2. Deposit to the first customer W address. Watch only that customer get
   credited. Show the transfer event carrying the customer ID.
3. Deposit to the plain contract address. Watch it land in the orphan queue.
   Say: today this sits in support. Here it is visible and recoverable.
4. Claim the orphan by signing with the sending wallet. Watch it credit the
   second customer. Show the claim registry transaction.
5. Try the same claim again. Show the registry rejecting it. Say: double
   claim protection lives on chain, not only in our database.
6. Finish on reconciliation. Contract balance equals subbalances plus
   unresolved orphans. Show the anchored Merkle root and one customer
   inclusion proof if time allows.

## Fallbacks

- If a wallet rejects the W address, send from the demo script and show the
  M address fallback crediting the same subledger.
- If RPC event reading is slow, show the seeded orphan claim first, then the
  live attributed deposit.
- Never fake a transaction hash. If a step fails live, say so and show the
  recorded testnet proof from the README.

## Submission evidence checklist

- Public repository link.
- README with run instructions.
- Treasury contract ID.
- Transaction hashes for attributed deposit, orphan deposit, claim registry
  write and rejected repeat claim.
- Demo video link, optional but recommended.
- Honest list of what is live, what is seeded and what is mocked.
