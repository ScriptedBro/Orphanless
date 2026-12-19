/**
 * Orphanless indexer.
 *
 * Watches treasury transfer events through Stellar RPC and classic M address
 * fallback payments through Horizon. Credits subbalances exactly once using
 * transaction hash plus event or operation index as the idempotency key.
 * Deposits with no customer ID, or an unknown ID, enter the orphan queue.
 *
 * Scaffold boundary. Event parsing lands after the day one spike captures
 * the real W address transfer event shape on testnet.
 */

export interface IndexerCursor {
  lastProcessedLedger: number;
  updatedAt: string;
}

export interface IndexerConfig {
  rpcUrl: string;
  horizonUrl: string;
  treasuryContractId: string;
  classicAccountId: string;
}

export const indexerRules = [
  "Credit keyed by transaction hash plus index. Replay is a no op.",
  "Unknown or missing customer ID goes to orphan queue. Never guess.",
  "Cursor persists across restarts. Ledger gaps flag reconciliation.",
  "Chain data is source of truth. Database is a view, not the truth.",
] as const;
