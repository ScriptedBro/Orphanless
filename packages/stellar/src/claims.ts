import type { CustomerId } from "./types";

/**
 * Orphan claim challenge construction and verification.
 *
 * The claimant signs a challenge naming the orphan transaction hash, the
 * intended customer and an expiry. The API verifies the signature against
 * the original source account and checks amount, asset and destination from
 * chain data before writing the on chain claim registry.
 */

export interface ClaimChallenge {
  orphanTransactionHash: string;
  intendedCustomerId: CustomerId;
  expiresAt: string;
  message: string;
}

export function buildClaimChallenge(
  orphanTransactionHash: string,
  intendedCustomerId: CustomerId,
  expiresAt: string,
): ClaimChallenge {
  const message = [
    "Orphanless orphan claim",
    `transaction: ${orphanTransactionHash}`,
    `customer: ${intendedCustomerId.toString()}`,
    `expires: ${expiresAt}`,
  ].join("\n");
  return { orphanTransactionHash, intendedCustomerId, expiresAt, message };
}

export function verifyClaimSignature(
  _challenge: ClaimChallenge,
  _signerAddress: string,
  _signature: string,
): boolean {
  throw new Error(
    "verifyClaimSignature pending wallet signing format decision in build",
  );
}
