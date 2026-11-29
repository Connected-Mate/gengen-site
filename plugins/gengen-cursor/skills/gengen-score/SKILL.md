---
name: gengen-score
description: Show my verified GenGenAI.org score, tampering status and publication state.
disable-model-invocation: true
---

Show the user's own GenGenAI.org result.

1. Call the `gengen_get_my_score` tool of the `gengen` MCP server (no arguments).
2. If it fails because sign-in is required, say: open Cursor Settings > Tools & MCP, click **Needs login** (or **Connect**) next to `gengen`, sign in with GitHub or Google, approve, then run `/gengen-score` again. Stop there.
3. If the server cannot be reached, say it in one sentence and point to https://gengenai.org/connector/. Do not guess a score.
4. If `hasScore` is false, say there is no evaluation yet and that `/gengen-evaluate` runs one (free). Stop there.
5. Otherwise present, briefly and in this order, exactly as returned (never recomputed or rounded differently):
   - `score` and `tier`: the verified GenGenAI.org score, with `scoredAt`,
   - `families`: each family `id` with `score` / `maxScore`,
   - `tamperFlagged`: if true, say the profile carries the public label "Tampering attempt detected" with the `tamperReasonCodes`, and `publishBlockedUntil` when present,
   - `evaluationsCount` and `nextEvaluationAllowedAt`: results are locked, the next evaluation is possible from that date,
   - `published` and `publicUrl` when the verified profile is published,
   - `message` and `siteUrl`: the next step, shown as a plain link.

Language: if the user typed `fr` or `en` after the command, use it; otherwise answer in the language the user writes in (English by default). Never mention a price. Never use the words "certification" or "certified".
