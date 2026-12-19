# Build plan

Stellar Hacks: Full Orbit. Submission closes Tuesday 29 December 2026 at
21:00 WAT. Judging: Working product 30, Innovation 25, Market fit 25, Code
quality 20.

## Scope

Build only these five things:

1. Customer creation returning W deposit address and M address fallback.
2. Indexer watching treasury transfer events and crediting subbalances
   exactly once.
3. Orphan queue with signed claim flow and on chain double claim registry.
4. Reconciliation screen showing contract balance, subbalances and orphans
   agreeing.
5. Signed webhooks for deposit credited and orphan received.

## Cut list

In order, if time runs short:

1. Merkle sum root anchoring goes first.
2. M address fallback goes second.
3. Webhook retries go third.

Never cut the orphan claim or the reconciliation screen. Those two are the
story.

## Ten day order

- Days one and two: spike, treasury contract, claim registry, W address
  encoding, first credited testnet deposit.
- Days three and four: indexer, API, customers, subbalances, webhooks.
- Day five: orphan queue and signed claim flow.
- Day six: reconciliation screen. Merkle root only if the screen is done
  early.
- Day seven: M address fallback.
- Day eight: tests for replay, unknown ID, wrong asset, double claim and
  indexer restart.
- Day nine: seeded demo, screenshots, short video.
- Day ten: README, contract IDs, transaction hashes, submission well before
  21:00 WAT.

## Definition of done for submission

- Judge can clone repo and follow run instructions without asking questions.
- Demo runs end to end on testnet with seeded data.
- Contract ID and transaction hashes are in README.
- Prior art page and honest limits page are linked from README.
- No secrets in repo history.
- Mocked pieces labelled as mocked.

## Risks and responses

- W address event shape differs from expectation. Spike on day one, rethink
  same day if customer ID is not in the event.
- Wallet rejects W address. Demo sends from script, M fallback shown.
- RPC retention or cursor gaps. Persistent cursor, gap detection, seeded
  demo fallback.
- Scope creep. Cut list above is agreed before building starts.
- Winner verification ID requirements. Confirm what ID is accepted before
  counting on prize money. Build value stands either way.
