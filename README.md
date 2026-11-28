# GenGen.dev

Measure real AI usage from verifiable proofs: GitHub read-only sign-in, AI markers in repositories and an optional local scanner you run yourself. No questionnaire. The score is 100 % deterministic, with no AI in the scoring. Verified profiles are listed in a public directory.

- Website: https://www.gengenai.org/
- Verify a contractor: https://www.gengenai.org/verify/
- Connect your AI assistant: https://www.gengenai.org/connector/

This repository holds the **published website** (served by GitHub Pages) and the **Claude Code plugin marketplace**. The source code lives in a private repository; files here are generated, so changes made directly in this repository are overwritten by the next publication.

## Claude Code plugin

```text
/plugin marketplace add Connected-Mate/gengen-site
/plugin install gengen@gengen
```

Then run `/mcp`, select **gengen**, choose **Authenticate** and sign in. The plugin gives `/gengen:score` (your verified score) and `/gengen:verify <name>` (look up a verified profile).

## Other AI clients (MCP)

MCP endpoint (Streamable HTTP, OAuth 2.1):

```text
https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp
```

Claude, ChatGPT, Cursor, Codex, VS Code, Gemini CLI and Kimi: step-by-step setup on https://www.gengenai.org/connector/. Payment and proof collection happen on the website only, never inside a connector.

## En français

GenGen.dev mesure l'usage réel de l'IA par des preuves vérifiables, sans questionnaire, avec un score 100 % déterministe. Site : https://www.gengenai.org/fr/. Ce dépôt contient le site publié et le plugin Claude Code ; il est généré automatiquement.

---

Published from source commit `886c816`.
