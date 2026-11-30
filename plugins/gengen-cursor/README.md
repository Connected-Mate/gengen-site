# AI Certificate by GenGenAI plugin for Cursor

*Private evidence-based evaluation, not an official certification.*

Run your GenGenAI.org evaluation from Cursor, read your **verified GenGenAI.org score** and check whether a contractor has a **AI Certificate profile**, without leaving the editor. Your own agent analyses how you work with AI on this machine with a monthly rubric; the server computes the score with fixed, deterministic weights, with no questionnaire and no AI in the scoring.

## Install

Install **AI Certificate by GenGenAI** from the Cursor Marketplace, or add only the MCP server with the button on https://gengenai.org/connector/. Then open Cursor Settings > Tools & MCP, click **Needs login** next to `gengen`, sign in with GitHub or Google and approve. Nothing else needs to be configured: the plugin holds no secret and no setting.

## Use

In Agent chat, type `/` and pick a skill:

| Skill | What it does |
|---|---|
| `/gengen-evaluate` | Runs your evaluation (free, one per calendar month): the agent gets the monthly rubric, analyses your local AI session logs read-only, shows you a summary, and sends only an anonymised report (levels, rubric scores, counts) after your OK. |
| `/gengen-score` | Your verified score, families, publication state and next step. Add `fr` for an answer in French. |
| `/gengen-verify <name>` | Looks up a name, profile slug, badge `#0001` or number `GG-2026-0001` in the public directory. |

You can also just ask, for example "is Ada Lovelace on GenGenAI.org?": the `gengen-guide` skill tells the agent when to use the tools.

Payment happens only on https://gengenai.org, never inside the plugin. The evaluation sends only an anonymised report, never raw logs, prompts, code, file contents or secrets. Revoke access any time from https://gengenai.org/account/.

The plugin files are under the MIT license (see `LICENSE`); the GenGenAI.org service itself is governed by https://gengenai.org/terms/.

## En français

*Évaluation privée par preuves, non officielle.*

Lisez votre **score vérifié GenGenAI.org** et vérifiez le **profil AI Certificate** d'un prestataire depuis Cursor. Installation : depuis le Cursor Marketplace, puis Cursor Settings > Tools & MCP > **Needs login** à côté de `gengen` (connexion GitHub ou Google). Compétences : `/gengen-evaluate` (lance votre évaluation, gratuite, une par mois civil ; seul un rapport anonymisé quitte la machine), `/gengen-score` (votre score) et `/gengen-verify <nom>` (recherche dans l'annuaire public). Le paiement se fait uniquement sur https://gengenai.org/fr/.
