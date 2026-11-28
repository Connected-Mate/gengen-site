---
name: score
description: Show my verified GenGen.dev score, profile and publication state.
argument-hint: "[fr|en]"
disable-model-invocation: true
---

Show the user's own GenGen.dev status.

1. Call the `gengen_get_status` tool of the `gengen` MCP server (no arguments).
2. If it fails because sign-in is required, say: run `/mcp`, pick `gengen`, choose **Authenticate**, sign in with GitHub or Google, approve, then run `/gengen:score` again. Stop there.
3. If the server cannot be reached, say it in one sentence and point to https://gengenai.org/connector/. Do not guess a score.
4. Otherwise present, briefly and in this order:
   - `score` and `tier`: the verified GenGen.dev score, exactly as returned (never recomputed or rounded differently),
   - `evidenceCoveragePercent`: how much of the score is backed by proofs,
   - `families`: each family code with `score` / `maxScore`, if any,
   - `step` and `hostingState`: where the user is (for example signed in, run verified, profile published),
   - `publicUrl` and `officialBadge` when the verified profile is published,
   - `message` and `siteUrl`: the next step, shown as a plain link.
5. If `score` is null (no verified run yet), say that the evaluation by verifiable proofs starts on the website and give the link the tool returned. Never mention a price.

Language: use `$ARGUMENTS` if it is `fr` or `en`; otherwise answer in the language the user writes in (English by default). Never use the words "certification" or "certified".
