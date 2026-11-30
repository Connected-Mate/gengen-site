# AI Certificate by GenGenAI plugin for Claude Code

*Private evidence-based evaluation, not an official certification.*

Run your GenGenAI.org evaluation from Claude Code, read your **verified GenGenAI.org score** and check whether a contractor has a **AI Certificate profile**, without leaving Claude Code. Your own agent analyses how you work with AI on this machine with a monthly rubric; the server computes the score with fixed, deterministic weights, with no questionnaire and no AI in the scoring.

## Install

One command, in a terminal (Claude Code 2.1.292 or later):

```bash
claude plugin install gengen --marketplace Connected-Mate/gengen-site
```

Or inside a Claude Code session (2.1.275 or later):

```text
/plugin install gengen --marketplace Connected-Mate/gengen-site
```

On older versions, add the marketplace first:

```text
/plugin marketplace add Connected-Mate/gengen-site
/plugin install gengen@gengen
```

Then run `/mcp`, select **plugin:gengen:gengen** (under Plugin MCPs), choose **Authenticate**, sign in with GitHub or Google and approve. The server may ask you to sign in once before the first lookup.

## Use

| Command | What it does |
|---|---|
| `/gengen:evaluate` | Runs your evaluation (free, one per calendar month): Claude gets the monthly rubric, analyses your local AI session logs read-only, shows you a summary, and sends only an anonymised report (levels, rubric scores, counts) after your OK. |
| `/gengen:score` | Your verified score, families, publication state and next step. `/gengen:score fr` answers in French. |
| `/gengen:verify <name>` | Looks up a name, profile slug, badge `#0001` or number `GG-2026-0001` in the public directory. |

You can also just ask, for example "is Ada Lovelace on GenGenAI.org?": the `gengen:guide` skill tells Claude when to use the tools.

Payment happens only on https://gengenai.org, never inside the plugin. The evaluation sends only an anonymised report, never raw logs, prompts, code, file contents or secrets. Revoke access any time from https://gengenai.org/account/.

The plugin files are under the MIT license (see `LICENSE`); the GenGenAI.org service itself is governed by https://gengenai.org/terms/.

## En français

*Évaluation privée par preuves, non officielle.*

Lisez votre **score vérifié GenGenAI.org** et vérifiez le **profil AI Certificate** d'un prestataire depuis Claude Code. Installation : `claude plugin install gengen --marketplace Connected-Mate/gengen-site` dans un terminal (ou les commandes `/plugin` ci-dessus), puis `/mcp` > `plugin:gengen:gengen` > Authenticate (connexion GitHub ou Google). Commandes : `/gengen:evaluate` (lance votre évaluation, gratuite, une par mois civil ; Claude analyse en local et en lecture seule vos journaux de session d'IA et n'envoie qu'un rapport anonymisé après votre accord), `/gengen:score` (votre score, `/gengen:score fr` pour une réponse en français) et `/gengen:verify <nom>` (recherche dans l'annuaire public). Le paiement se fait uniquement sur https://gengenai.org/fr/.
