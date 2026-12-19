# Prior art and the exact gap

Checked 19 December 2026. This page exists so the project never overclaims.
Orphanless is not untouched, and the pitch must not say it is.

## What already exists

### Protocol 30 and CAP 84

Stellar Protocol 30, called Bell, added muxed contract addresses. A W address
combines a contract address with a 64 bit ID. Tokens sent to it land in the
contract, and the ID is recorded in the transfer event so the receiving
application knows which customer the deposit was for. Stellar describes
exchanges, ramps and custodial products running an omnibus model in a smart
account as the target use. The primitive is provided by the protocol.
Orphanless builds operations on top of it.

Source: https://stellar.org/blog/developers/introducing-bell-protocol-30-on-stellar

### SendAm

SendAm is a WhatsApp payments app mapping phone numbers to Stellar wallets.
Its public repository already routes classic M address deposits to virtual
subaccounts exactly once, leaves unknown subaccount deposits unclaimed for
reconciliation, and routes memo exceptions to an admin resolution flow.

On 16 December 2026 SendAm opened a public issue to build a Protocol 30
CAP 84 muxed contract deposit router. When checked on 19 December 2026 the
issue was open in backlog with no assignee, no comments, no closing pull
request, and no deposit router contract in the public contracts directory.

SendAm is therefore not the full Orphanless product today. It is close enough
on the core that Orphanless cannot be called untouched. If SendAm ships its
planned W router, the remaining difference is mainly the operator facing
rescue and proof layer.

Sources:

- https://github.com/EF-CHAIN/SendAm/issues/1098
- https://github.com/EF-CHAIN/SendAm

### Octo

Octo provides Wallet as a Service for stablecoins on Stellar. It generates a
dedicated deposit address per customer, detects deposits, supports withdrawals
and signed webhooks. Its documented model uses classic M addresses into one
master account with a memo fallback, and unattributed deposits are
quarantined.

Source: https://www.octohq.org/docs

### Velo

Velo is a public testnet USDC invoicing and checkout project on Stellar. It
identifies invoices through memo IDs or classic muxed M destinations,
reconciles payments, sends signed webhooks and has a Soroban payment contract
on testnet.

Source: https://github.com/VELOxyz/velo-core

### Manual orphan recovery elsewhere

Proof of control recovery for missing memo deposits is an established manual
process. Stellar deposit guides describe pooled accounts separated by memo,
payments without memo succeeding and being quarantined as orphans, and manual
recovery using the transaction hash. Other chains document the same pattern:
detection, manual reconciliation queue, proof of control by signed message,
then attachment to an order or return to origin.

Sources:

- https://xora.finance/guides/deposit-xlm-on-stellar-to-xora
- https://www.fiatside.com/en/blog/missing-memo-recovering-an-xrp-or-ton-deposit

## The exact gap Orphanless targets

No live product was found on 19 December 2026 combining all of these in one
operator product:

1. W address deposits into one smart account treasury with attribution from
   the transfer event.
2. Classic M address fallback feeding the same customer subledger.
3. Sender signed orphan rescue with chain data verification.
4. On chain double claim registry that survives backend restarts and operator
   changes.
5. Treasury reconciliation across contract balance, subbalances and
   unresolved orphans.
6. Signed webhooks for credited deposits and received orphans.
7. Customer Merkle inclusion proofs against an anchored snapshot root.

That is a combination gap, not proof that nobody private, unindexed or still
building for this hackathon has done it. The README and pitch must say
exactly that.

## Pitch wording that stays honest

Say: the deposit operations layer for the new Stellar smart account model,
combining W address deposits, orphan rescue with proof of control, an on
chain double claim registry and reconciliation in one place.

Do not say: first deposit tool on Stellar, first orphan recovery, or
untouched idea.
