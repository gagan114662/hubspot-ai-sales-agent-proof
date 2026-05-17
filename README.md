# OP-046 HubSpot AI Sales Agent Proof

Runnable proof for the n8n Community paid requirement:

https://community.n8n.io/t/looking-for-n8n-expert-to-build-ai-sales-agent-with-openai-hubspot/251817

This proof targets the exact failure mode the buyer named: nested JSON arrays breaking an n8n landing-page webhook to HubSpot/OpenAI workflow.

## What It Proves

- Landing-page webhook intake.
- Nested lead payload normalization before HubSpot writes.
- Missing-email rejection path.
- Intent classification and draft-email scaffold.
- Audit result for each run.

## Proposed Paid Starter Milestone

Fix the normalization and logging layer first, then connect the buyer's real HubSpot credentials after acceptance.

## Validation

Run: \`node scripts/validate-proof.mjs\`

