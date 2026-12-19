# Day one spike checklist

Goal: prove or kill the riskiest assumption in under two hours, before
building the rest.

Assumption: a deposit to a W address lands in the treasury contract and the
transfer event records the 64 bit customer ID, readable through RPC.

## Setup

- [ ] Pin Rust, Soroban SDK, Stellar CLI and JavaScript SDK versions here.
- [ ] Fund deployer and sender accounts on testnet.
- [ ] Choose test asset and record issuer.
- [ ] Deploy minimal treasury contract. Record contract ID.
- [ ] Initialise contract with operator admin address.

## Checks

- [ ] Create W addresses for customer IDs 1001 and 1002 from the contract.
- [ ] Record exact encoding method and SDK calls used.
- [ ] Send test asset to customer 1001 W address.
- [ ] Read transfer event through RPC. Save raw event JSON in spike notes.
- [ ] Confirm customer ID in event equals 1001.
- [ ] Send test asset to plain contract address.
- [ ] Confirm event arrives with no customer ID. This is the orphan case.
- [ ] Send to unknown customer ID 9999. Confirm behaviour. Expected orphan.
- [ ] Register a claim in the registry. Record transaction hash.
- [ ] Register same claim again. Confirm rejection.
- [ ] Check which wallets accept the W address in their send flow.
- [ ] Note RPC event retention and cursor behaviour.

## Decision

- Pass: build indexer, API and dashboard per docs/build-plan.md. Implement
  `packages/stellar` encoding and event parsing from captured evidence.
- Fail: stop, record what the event actually contains, and rethink the
  attribution route the same day. Do not build on a guessed event shape.

## Evidence to paste into README

- Treasury contract ID.
- Attributed deposit transaction hash.
- Orphan deposit transaction hash.
- Claim registry transaction hash.
- Rejected repeat claim evidence.
