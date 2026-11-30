---
name: score
description: Show my verified AI Certificate by GenGenAI score, per-tool levels, tampering status and publication state.
argument-hint: "[fr|en]"
disable-model-invocation: true
---

Show the user's own GenGenAI.org result.

1. Call the `gengen_get_my_score` tool of the `gengen` MCP server (no arguments).
2. If it fails because sign-in is required, say: run `/mcp`, pick `gengen` (listed as `plugin:gengen:gengen` under Plugin MCPs), choose **Authenticate**, sign in with GitHub or Google, approve, then run `/gengen:score` again. Stop there.
3. If the server cannot be reached, say it in one sentence and point to https://gengenai.org/connector/. Do not guess a score.
4. If `hasScore` is false, say there is no evaluation yet and that `/gengen:evaluate` runs one (free). Stop there.
5. Otherwise present, briefly and in this order, exactly as returned (never recomputed or rounded differently):
   - `score` and `tier`: the verified GenGenAI.org score, with `scoredAt`,
   - the per-tool levels and the rubric dimensions, the method version and the validity date as returned,
   - `families`: each family `id` with `score` / `maxScore`,
   - the disclaimer returned with the result ("Private evidence-based evaluation, not an official certification."),
   - `tamperFlagged`: if true, say the profile carries the public label "Tampering attempt detected" with the `tamperReasonCodes`, and `publishBlockedUntil` when present,
   - `evaluationsCount` and `nextEvaluationAllowedAt`: one evaluation per calendar month, the next one is possible from that date,
   - `published` and `publicUrl` when the AI Certificate profile is published,
   - `message` and `siteUrl`: the next step, shown as a plain link.

Language: use `$ARGUMENTS` if it is `fr` or `en`; otherwise answer in the language the user writes in (English by default). Never mention a price. Never say "certified"; the word appears only in the product name and its disclaimer.
