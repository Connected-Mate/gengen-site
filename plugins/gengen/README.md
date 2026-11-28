# GenGen.dev plugin for Claude Code

Read your **verified GenGen.dev score** and check whether a contractor has a **verified profile**, without leaving Claude Code. GenGen.dev is an evaluation by verifiable proofs: the score is deterministic, computed from objective proofs, with no questionnaire and no AI in the scoring.

## Install

```text
/plugin marketplace add Connected-Mate/gengen-site
/plugin install gengen@gengen
```

Then run `/mcp`, select **gengen**, choose **Authenticate**, sign in with GitHub or Google and approve. The server may ask you to sign in once before the first lookup.

## Use

| Command | What it does |
|---|---|
| `/gengen:score` | Your verified score, families, publication state and next step. `/gengen:score fr` answers in French. |
| `/gengen:verify <name>` | Looks up a name, profile slug, badge `#0001` or number `GG-2026-0001` in the public directory. |

You can also just ask, for example "is Ada Lovelace on GenGen.dev?": the `gengen:guide` skill tells Claude when to use the tools.

Payment, proof collection and the local scanner happen on https://gengenai.org, never inside the plugin. Revoke access any time from https://gengenai.org/account/.

Advanced: set `GENGEN_MCP_URL` in your environment to point the plugin at another server (for example a local test server).

## En français

Lisez votre **score vérifié GenGen.dev** et vérifiez le **profil vérifié** d'un prestataire depuis Claude Code. Installation : les deux commandes `/plugin` ci-dessus, puis `/mcp` > gengen > Authenticate (connexion GitHub ou Google). Commandes : `/gengen:score` (votre score, `/gengen:score fr` pour une réponse en français) et `/gengen:verify <nom>` (recherche dans l'annuaire public). Le paiement et la collecte des preuves se font uniquement sur https://gengenai.org/fr/.
