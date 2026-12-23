# Kestrel key requests

A static, interactive prototype of an API key request workflow. All people, requests, and key records are fictional. The prototype is a product exercise, not a security control.

Open `index.html` in a modern browser. No installation, server, account, or network access is required. Choose one of the four scenarios, submit the form, open the review queue, record a decision, and return to the request status. The inventory includes a simulated dependency check for K24.

## Design

- Requesters provide purpose, permissions, owner, fallback, and timing.
- Tool admins review requests. Broad requests require a simulated security-review confirmation before approval. The demo flags selected broad access and a few written admin terms; it is not a complete permission classifier. Related records for supported mock tools must be considered and explained before approval.
- Urgent requests display a separate escalation note. One-hour coverage is an assumption to validate, not a guaranteed service level.
- Retirement of the payment reconciliation key requires a dependency check and a transition plan.

All decisions are simulated locally in memory. The application keeps one request at a time and resets on refresh. It does not create, store, deliver, or disable real credentials; send messages; enforce permissions; or connect to a backend. Review dates and fallback teams are fictional. The key catalog contains metadata only.

## Checks

Run `node tests/workflow.test.cjs` for the simulated workflow checks. Browser rendering and assistive-technology behavior also need manual review before presentation.
