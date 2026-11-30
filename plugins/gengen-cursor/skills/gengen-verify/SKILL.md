---
name: gengen-verify
description: Check whether a contractor or candidate has a published verified AI Certificate by GenGenAI profile (GenGenAI.org directory).
disable-model-invocation: true
---

Look up the text the user typed after `/gengen-verify` (or the name they asked about) in the public GenGenAI.org directory.

1. Trim that text. If it is empty, ask the user for a name, a profile slug, a badge such as `#0001` or a verification number such as `GG-2026-0001`, and stop.
2. If it is longer than 120 characters, tell the user the search accepts 1 to 120 characters and ask for a shorter query. Do not call the tool.
3. Call the `gengen_verify_vendor` tool of the `gengen` MCP server with `query` set to that text.
4. If the tool answers that sign-in is required, say: open Cursor Settings > Tools & MCP, click **Needs login** (or **Connect**) next to `gengen`, sign in with GitHub or Google, approve, then run `/gengen-verify` again. Stop there.
5. If the server cannot be reached, say it in one sentence and point to https://gengenai.org/verify/. Do not guess.
6. If `found` is true, list each entry of `matches`, exactly as returned: `fullName` (with `roleTitle` and `employer` when present), verified GenGenAI.org `score` and `tier`, `officialBadge` and verification number `certificateCode`, `verifiedAt` and `expiresAt` dates, the AI tools in `providers`, the code hosts in `platforms`, any `verifiedClients`, and the `publicUrl` link. If `expiresAt` is in the past, say the AI Certificate profile has expired.
7. If `found` is false, say: no published verified GenGenAI.org profile matches this query. Add that this says nothing about the person's skills: they may not have published a profile. Give the `directoryUrl` link. Never speculate.

Answer in the language the user writes in (English by default). Never say "certified"; the word appears only in the product name and its disclaimer.
