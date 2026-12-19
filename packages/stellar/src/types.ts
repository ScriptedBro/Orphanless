/**
 * Shared domain types for Orphanless.
 *
 * Money is always integer minor units. Stellar assets use seven decimals.
 * Amounts cross API boundaries as strings to avoid JSON number precision loss.
 */

export type CustomerId = bigint;

export type DepositRoute = "w_address" | "m_address" | "orphan";

export type OrphanStatus =
  | "unresolved"
  | "credited"
  | "refunded"
  | "manual_review";

export interface Customer {
  customerId: CustomerId;
  externalId: string;
  wAddress: string;
  mAddress: string;
  createdAt: string;
}

export interface Deposit {
  transactionHash: string;
  /** Event index for contract events, operation index for classic payments. */
  index: number;
  customerId: CustomerId | null;
  source: string;
  asset: string;
  amountMinor: bigint;
  route: DepositRoute;
  ledger: number;
  creditedAt: string | null;
}

export interface Orphan {
  transactionHash: string;
  source: string;
  asset: string;
  amountMinor: bigint;
  ledger: number;
  status: OrphanStatus;
  resolvedCustomerId: CustomerId | null;
  registryTransactionHash: string | null;
}

export interface ReconciliationLine {
  asset: string;
  treasuryBalanceMinor: bigint;
  subbalancesMinor: bigint;
  unresolvedOrphansMinor: bigint;
  differenceMinor: bigint;
  balanced: boolean;
}

/** Idempotency key for exactly once crediting. */
export function creditKey(transactionHash: string, index: number): string {
  return `${transactionHash}:${index}`;
}
