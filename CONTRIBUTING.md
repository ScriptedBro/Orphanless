# Contributing

Orphanless is being built for Stellar Hacks: Full Orbit, closing
29 December 2026 at 21:00 WAT.

Rules that protect the build:

1. Prove chain behaviour on testnet before coding around it. Record evidence
   in docs/runbook.md.
2. Money is integer minor units. No floating point amounts anywhere.
3. Every credit path needs an idempotency key and a replay test.
4. Claim registry writes happen before crediting. Never bypass the registry.
5. No secrets in code, logs, screenshots or commit history.
6. Prior art claims stay honest. Read docs/prior-art.md before writing pitch
   copy.
7. Mocked or seeded demo pieces are labelled as mocked or seeded.
