---
name: gengen-evaluate
description: Run my GenGenAI.org evaluation by verifiable proofs from this coding agent (free, result locked for 30 days).
disable-model-invocation: true
---

Run the user's GenGenAI.org evaluation. Load the `gengen-guide` skill rules first and follow them.

1. Tell the user: the evaluation is free, its result is final and locked for 30 days, and if they publish, their profile shows the latest result. Ask whether to continue; stop if they say no.
2. Call `gengen_get_evaluation_brief` (no arguments).
   - Sign-in required: say open Cursor Settings > Tools & MCP, click **Needs login** (or **Connect**) next to `gengen`, sign in with GitHub or Google, approve, then run `/gengen-evaluate` again. Stop there.
   - `evaluation_locked`: give the `nextAllowedAt` date and suggest `/gengen-score`. Stop there.
   - Any other refusal: show its message as is and stop.
3. Follow the brief's checklist exactly, in order, locally and read-only. Build the report so it matches the brief's JSON schema (no extra keys). Only counts, repo-relative paths and public pointers; never source code, file contents, secrets, tokens, private repo names or personal data.
4. Show the user a short summary of what will be sent and remind them the result is final. Wait for an explicit OK.
5. Call `gengen_submit_evidence` with `runId`, `nonce` and `report`.
   - `rejected`: fix only the listed fields (never add claims you did not observe) and resubmit in the same run.
   - `scored` or `tampering_detected`: show the result as returned.
6. Call `gengen_get_my_score` and present it like `/gengen-score`.
7. Ask whether to publish the verified profile. Call `gengen_publish_profile` with `confirm: true` only on an explicit yes. On `payment_required`, give the returned link as is: the next step happens on the website.

Language: if the user typed `fr` or `en` after the command, use it; otherwise the user's language (English by default). Never mention a price. Never use the words "certification" or "certified".
