# Kestrel key requests

A static, interactive prototype of an API key request workflow. All people, requests, and key records are fictional. The prototype is a product exercise, not a security control.

Open `index.html` in a modern browser. Keep `app.js` alongside it. No installation, server, account, or network access is required. Use **View as** to switch between Requester / key owner, Tool admin, and Security. Choose a scenario and submit it as the requester, switch to the tool-admin queue to decide, and return to the requester to see the outcome. Broad-access requests also require a simulated review recorded in the Security view. Urgent follow-ups appear there after approval.

## Design

- Requesters provide purpose, permissions, owner, fallback, and timing.
- Tool admins review requests. Broad requests require a review recorded by the simulated Security role before approval. The demo flags selected broad access and a few written admin terms; it is not a complete permission classifier. Related records for supported mock tools must be considered and explained before approval.
- Urgent requests display a separate escalation note. One-hour coverage is an assumption to validate, not a guaranteed service level.
- Changes requested can be revised and resubmitted with the request history intact. Duplicate decisions, urgent escalation, and post-incident follow-up are recorded in the demo.
- Ownership transfers include a fallback and handoff note. In the inventory, the key owner requests retirement of K24; the tool admin checks the dependency and a transition plan, or records a hold.

All decisions are simulated locally in memory. The application keeps one request at a time and resets on refresh. Manager notifications and IT escalation entries are simulated and never sent. Switching roles does not authenticate anyone or enforce real access controls. The prototype does not create, store, deliver, or disable real credentials; send messages; or connect to a backend. Review dates, fallback teams and the escalation route are fictional. The key catalog contains metadata only.

## Checks

Run `node tests/workflow.test.cjs` for the simulated workflow checks. Browser rendering and assistive-technology behavior also need manual review before presentation.
