import type { CustomerId } from "./types";

/**
 * Treasury transfer event parsing.
 *
 * The day one spike records the exact event shape for a W address deposit on
 * testnet, including where the customer ID appears. Parser implementation
 * follows that evidence. Until then, types define the contract the indexer
 * will consume.
 */

export interface TreasuryTransferEvent {
  transactionHash: string;
  eventIndex: number;
  ledger: number;
  from: string;
  /** Null means bare deposit to the plain contract address: an orphan. */
  customerId: CustomerId | null;
  asset: string;
  amountMinor: bigint;
}

export function parseTreasuryTransferEvent(
  _rawEvent: unknown,
): TreasuryTransferEvent {
  throw new Error(
    "parseTreasuryTransferEvent pending day one spike event shape capture",
  );
}
