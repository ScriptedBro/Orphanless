import type { CustomerId } from "./types";

/**
 * W address handling for Protocol 30 muxed contract addresses.
 *
 * A W address combines the treasury contract address with a 64 bit customer
 * ID. The exact encoding and SDK support must be verified in the day one
 * spike before this module is trusted. See scripts/day-one-spike.md.
 *
 * Scaffold rule: no invented encoding. These functions throw until the spike
 * confirms the current SDK behaviour on testnet.
 */

export interface DecodedWAddress {
  contractId: string;
  customerId: CustomerId;
}

export function encodeWAddress(
  _contractId: string,
  _customerId: CustomerId,
): string {
  throw new Error(
    "encodeWAddress pending day one spike verification of Protocol 30 SDK support",
  );
}

export function decodeWAddress(_wAddress: string): DecodedWAddress {
  throw new Error(
    "decodeWAddress pending day one spike verification of Protocol 30 SDK support",
  );
}

export function isWAddress(address: string): boolean {
  return address.startsWith("W");
}
