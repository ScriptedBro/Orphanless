# Operator API

Planned API surface for the hackathon build. Endpoints are scaffolded in
`apps/api` and become live as the build progresses. Amounts are integer minor
units as strings, because JSON numbers cannot safely hold all 64 bit values.
Stellar assets use seven decimals, so 10000000 means 1.0000000.

## Authentication

Operator API keys for server to server calls. Claim page endpoints use a
signed challenge instead of an API key. Keys never ship in frontend code.

## Customers

### Create customer

`POST /v1/customers`

Request:

```json
{
  "external_id": "cust_1001",
  "label": "Demo customer one"
}
```

Response:

```json
{
  "customer_id": "1001",
  "external_id": "cust_1001",
  "w_address": "W...",
  "m_address": "M...",
  "created_at": "2026-12-20T00:00:00Z"
}
```

Customer IDs are allocated once and never reused. Creating the same
external ID twice returns the existing customer.

### Get customer balance

`GET /v1/customers/{customer_id}/balances`

Returns subbalance per asset, plus deposit history references.

## Deposits

### List deposits

`GET /v1/deposits?customer_id=1001&status=credited`

Each deposit carries transaction hash, event or operation index, source,
asset, amount, route of W, M or orphan, and credit timestamp.

## Orphans

### List orphans

`GET /v1/orphans?status=unresolved`

### Start claim

`POST /v1/orphans/{transaction_hash}/claim/challenge`

Request names the intended customer. Response returns a challenge string and
expiry for the sending wallet to sign.

### Submit claim

`POST /v1/orphans/{transaction_hash}/claim`

Request carries intended customer, signer address and signature. API verifies
chain data and signature, writes the Soroban claim registry, then credits or
refunds. Possible outcomes:

- `credited` with registry transaction hash.
- `refunded` to original source with registry transaction hash.
- `manual_review` for pooled exchange sources.
- `already_claimed` when the registry rejects a repeat claim.
- `verification_failed` with a plain reason.

## Reconciliation

### Get reconciliation

`GET /v1/reconciliation`

Returns per asset treasury balance, total subbalances, total unresolved
orphans, difference, and status of balanced or attention needed.

### Anchor snapshot root

`POST /v1/reconciliation/snapshots`

Builds Merkle sum tree over subbalances, anchors root in treasury contract,
returns snapshot ID, root and contract transaction hash.

### Customer inclusion proof

`GET /v1/customers/{customer_id}/inclusion-proof?snapshot_id=...`

Returns customer balance, Merkle path and anchored root reference so the
customer can verify inclusion without seeing other balances.

## Webhooks

Signed POST requests to the operator endpoint. Event types:

- `deposit.credited`
- `orphan.received`
- `orphan.claimed`
- `orphan.manual_review`
- `reconciliation.difference_detected`

Payload shape:

```json
{
  "event_id": "evt_...",
  "type": "deposit.credited",
  "created_at": "2026-12-20T00:00:00Z",
  "data": {
    "customer_id": "1001",
    "asset": "USDC:issuer...",
    "amount": "250000000",
    "transaction_hash": "...",
    "route": "w_address"
  }
}
```

Operators must verify the signature, deduplicate by event ID and reject stale
timestamps. Retry policy and signature header name are finalised during the
build and documented here before submission.
