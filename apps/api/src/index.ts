/**
 * Orphanless operator API.
 *
 * Scaffold boundary. Endpoint contract lives in docs/api.md.
 * Implementation order follows docs/build-plan.md:
 * customers and balances first, orphan claims next, reconciliation after.
 */

export const apiRoutes = [
  "POST /v1/customers",
  "GET /v1/customers/:customerId/balances",
  "GET /v1/deposits",
  "GET /v1/orphans",
  "POST /v1/orphans/:transactionHash/claim/challenge",
  "POST /v1/orphans/:transactionHash/claim",
  "GET /v1/reconciliation",
  "POST /v1/reconciliation/snapshots",
  "GET /v1/customers/:customerId/inclusion-proof",
] as const;

export const webhookEventTypes = [
  "deposit.credited",
  "orphan.received",
  "orphan.claimed",
  "orphan.manual_review",
  "reconciliation.difference_detected",
] as const;

export type WebhookEventType = (typeof webhookEventTypes)[number];
