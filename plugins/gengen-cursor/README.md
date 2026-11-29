# GenGenAI.org plugin for Cursor

Run your GenGenAI.org evaluation from Cursor, read your **verified GenGenAI.org score** and check whether a contractor has a **verified profile**, without leaving the editor. GenGenAI.org is an evaluation by verifiable proofs: the score is deterministic, computed from objective proofs, with no questionnaire and no AI in the scoring.

## Install

Install **GenGenAI.org** from the Cursor Marketplace, or add only the MCP server with the button on https://gengenai.org/connector/. Then open Cursor Settings > Tools & MCP, click **Needs login** next to `gengen`, sign in with GitHub or Google and approve. Nothing else needs to be configured: the plugin holds no secret and no setting.

## Use

In Agent chat, type `/` and pick a skill:

| Skill | What it does |
|---|---|
| `/gengen-evaluate` | Runs your evaluation (free, result locked for 30 days): the agent follows the GenGenAI.org brief locally and read-only, shows you a summary, and sends only counts and public pointers after your OK. |
| `/gengen-score` | Your verified score, families, publication state and next step. Add `fr` for an answer in French. |
| `/gengen-verify <name>` | Looks up a name, profile slug, badge `#0001` or number `GG-2026-0001` in the public directory. |

You can also just ask, for example "is Ada Lovelace on GenGenAI.org?": the `gengen-guide` skill tells the agent when to use the tools.

Payment happens only on https://gengenai.org, never inside the plugin. The evaluation sends only counts and public pointers, never code, file contents or secrets. Revoke access any time from https://gengenai.org/account/.

The plugin files are under the MIT license (see `LICENSE`); the GenGenAI.org service itself is governed by https://gengenai.org/terms/.

## En français

Lisez votre **score vérifié GenGenAI.org** et vérifiez le **profil vérifié** d'un prestataire depuis Cursor. Installation : depuis le Cursor Marketplace, puis Cursor Settings > Tools & MCP > **Needs login** à côté de `gengen` (connexion GitHub ou Google). Compétences : `/gengen-evaluate` (lance votre évaluation, gratuite, résultat figé 30 jours), `/gengen-score` (votre score) et `/gengen-verify <nom>` (recherche dans l'annuaire public). Le paiement se fait uniquement sur https://gengenai.org/fr/.
