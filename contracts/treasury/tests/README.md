# Treasury contract tests

Required cases before testnet deployment:

1. Initialize sets admin once. Second initialize panics.
2. Register claim stores record and emits event.
3. Register same orphan transaction hash twice. Second call panics with
   already claimed.
4. Register claim with zero or negative amount panics.
5. Non admin cannot register claim or anchor root.
6. Anchor root stores root and updates latest snapshot.
7. Anchor same snapshot ID twice panics.
8. Get claim and get root return None for unknown keys.
9. Claim record survives ledger advancement within TTL expectations, and TTL
   extension strategy is documented for production.

Test code lands with the day one spike, once the local Rust and Stellar
toolchain versions are pinned in the runbook.
