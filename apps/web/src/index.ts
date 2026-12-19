/**
 * Orphanless web app.
 *
 * Screens for the hackathon build:
 * 1. Operator dashboard: customers, W and M addresses, subbalances.
 * 2. Deposits feed with route badges for W, M and orphan.
 * 3. Orphan queue with age, amount, source and claim status.
 * 4. Claim page: transaction hash entry, wallet signature, outcome.
 * 5. Reconciliation: contract balance, subbalances, orphans, difference.
 *
 * Scaffold boundary. UI implementation follows the API and indexer.
 * Seeded demo data must be labelled as seeded in the interface.
 */

export const webScreens = [
  "dashboard",
  "deposits",
  "orphans",
  "claim",
  "reconciliation",
] as const;
