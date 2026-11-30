import{a as e,d as t,f as n,s as r,t as i}from"./main-BqRglLnm.js";import{t as a}from"./stage-DUmqpWbC.js";import{n as o,r as s,t as c}from"./doc-kit-K3ZRhMPO.js";var l={meta:{title:`Connecter votre IA`,description:`Ajoutez le connecteur MCP GenGenAI.org à Claude, ChatGPT, Codex, Cursor, Gemini CLI, Kimi, Copilot, Windsurf, Antigravity ou OpenCode. Une URL, une connexion dans le navigateur.`},page:{eyebrow:`Connecteur MCP`,title:`Demandez votre score vérifié à votre IA`,titleA:`Demandez à`,titleB:`votre score vérifié.`,lead:`Une seule URL pour tous les assistants qui parlent MCP. Votre agent analyse vos logs d'IA sur votre machine et ne renvoie que des agrégats, jamais vos logs ni votre code. Connectez-vous une fois dans le navigateur, puis demandez.`,urlLabel:`URL du serveur MCP`,primary:`Choisir mon assistant`,secondary:`Comment se passe la connexion`},kit:{copy:`Copier`,copied:`Copié`,copyFailed:`Le navigateur a bloqué la copie. Le texte est sélectionné : faites Ctrl+C ou Cmd+C.`},term:{title:`claude — ~/projets`,label:`Exemple : dans Claude Code, l'agent reçoit la grille GenGenAI, analyse les logs locaux, envoie son rapport et lit un score vérifié.`,caption:`Session d'exemple. Votre agent affiche votre propre résultat.`,ask:`Donne-moi mon score vérifié GenGenAI.`,tool:`⏺ gengen · gengen_get_evaluation_brief`,toolOk:`  ⎿  grille du mois · règles de vie privée et d'intégrité`,answer1:`Analyse en cours — plus rien à dire tant qu'elle n'est pas terminée.`,answer2:`⏺ gengen · gengen_submit_evidence`,answer3:`  ⎿  rapport accepté · des agrégats, aucun log`,ask2:`Qu'est-ce que j'obtiens ?`,tool2:`⏺ gengen · gengen_get_my_score`,toolOk2:`  ⎿  74/100 · Power User · privé tant que vous ne publiez pas`},setup:{eyebrow:`Installation`,title:`Choisissez votre assistant`,lead:`Chaque onglet donne les étapes exactes et la configuration à coller. Le lien d'un onglet se partage.`,tablist:`Assistants IA`,steps:`Étapes`,config:`Configuration`,docs:`Documentation officielle`,install:`Ajouter à Cursor`,installVscode:`Installer dans VS Code`,installHint:`Ouvre l'application avec le serveur prérempli. Vous validez ensuite dans l'application.`,firstUse:`Première utilisation : votre navigateur ouvre la page GenGenAI.org. Connectez-vous avec GitHub ou Google et autorisez. Rien à recopier à la main.`},kinds:{app:`Application`,cli:`Terminal`,editor:`Éditeur`},clients:{claude:{s1:`Dans Claude (web, ordinateur ou mobile), ouvrez Personnaliser, puis Connecteurs.`,s2:`Cliquez sur Ajouter, puis Ajouter un connecteur personnalisé.`,s3:`Nommez-le GenGenAI.org et collez l'URL du serveur MCP ci-dessous. Cliquez sur Continuer.`,s4:`Gardez les réglages d'authentification marqués Détecté, puis cliquez sur Ajouter.`,s5:`Cliquez sur Connecter. La page GenGenAI.org s'ouvre : connectez-vous et autorisez.`,note:`Offres Team et Enterprise : un propriétaire ajoute le connecteur une fois dans Paramètres de l'organisation, Connecteurs. Chaque membre clique ensuite sur Connecter.`},"claude-code":{s1:`Lancez la commande ci-dessous dans votre terminal. Elle ajoute le serveur pour votre utilisateur, dans tous vos projets.`,s2:`Ouvrez Claude Code et tapez /mcp. Choisissez gengen, puis Authenticate.`,s3:`Votre navigateur s'ouvre. Connectez-vous, autorisez, puis revenez dans Claude Code.`,note:`Vous préférez un plugin ? Le plugin GenGenAI ajoute le même serveur et trois skills.`},chatgpt:{s1:`Dans ChatGPT sur le web, ouvrez chatgpt.com/plugins. Le mode développeur doit être activé (Paramètres, Applications, Paramètres avancés). Dans un espace de travail, un admin l'active d'abord.`,s2:`Cliquez sur +, puis Add custom MCP server.`,s3:`Nommez-le GenGenAI.org. Dans Connection, collez l'URL du serveur ci-dessous.`,s4:`Choisissez OAuth pour l'authentification. Lisez l'avertissement, cochez I understand and want to continue, puis Create as a plugin.`,s5:`Installez le plugin et connectez-vous sur la page GenGenAI.org qui s'ouvre.`,note:`Le mode développeur dépend de votre offre ChatGPT.`},codex:{s1:`Lancez les deux commandes. La première ajoute le serveur, la seconde ouvre la connexion.`,s2:`Autorisez sur la page GenGenAI.org. Codex garde la clé pour vous.`,s3:`Pas de navigateur sur cette machine ? Lancez codex mcp login gengen --no-browser et recollez l'URL de retour.`,note:`Vous pouvez aussi ajouter le bloc ci-dessous à la main dans ~/.codex/config.toml.`},cursor:{s1:`Cliquez sur Ajouter à Cursor. Cursor s'ouvre avec le serveur prérempli. Cliquez sur Install.`,s2:`Ou collez le JSON ci-dessous dans ~/.cursor/mcp.json (tous les projets) ou .cursor/mcp.json (un projet).`,s3:`Dans Settings, MCP, le serveur affiche Needs login. Cliquez dessus, connectez-vous et autorisez.`,note:``},"gemini-cli":{s1:`Lancez la commande ci-dessous. Elle ajoute le serveur à vos réglages utilisateur.`,s2:`Ouvrez Gemini CLI et lancez /mcp auth gengen. Votre navigateur s'ouvre : connectez-vous et autorisez.`,s3:`Ou ajoutez le JSON ci-dessous à ~/.gemini/settings.json. Les serveurs distants utilisent httpUrl.`,note:``},kimi:{s1:`Lancez les deux commandes. La première ajoute le serveur avec OAuth, la seconde ouvre la connexion.`,s2:`Autorisez sur la page GenGenAI.org. Kimi garde la clé en cache.`,s3:`Vérifiez avec kimi mcp test gengen. La commande liste les quatre outils GenGenAI.`,note:``},copilot:{s1:`Cliquez sur Installer dans VS Code, ou lancez la commande ci-dessous.`,s2:`Ou ajoutez le JSON ci-dessous à .vscode/mcp.json (un espace de travail).`,s3:`Démarrez le serveur depuis mcp.json ou avec MCP: List Servers. VS Code ouvre le navigateur : connectez-vous et autorisez.`,note:`Copilot utilise le serveur en mode agent.`},windsurf:{s1:`Dans Windsurf, ouvrez le panneau Cascade, puis MCP servers, puis View raw config.`,s2:`Ajoutez l'entrée gengen ci-dessous à mcp_config.json et enregistrez.`,s3:`Rafraîchissez la liste MCP. À la première utilisation, Windsurf ouvre la page de connexion : connectez-vous et autorisez.`,note:``},antigravity:{s1:`Dans le panneau de l'agent, ouvrez le menu …, puis MCP Servers, Manage MCP Servers, View raw config.`,s2:`Ajoutez l'entrée gengen ci-dessous à mcp_config.json et enregistrez.`,s3:`Dans Customizations, MCP Servers, cliquez sur Authenticate à côté de gengen. Connectez-vous, puis collez dans Antigravity le code obtenu.`,note:``},opencode:{s1:`Ajoutez l'entrée gengen ci-dessous à opencode.json (projet) ou ~/.config/opencode/opencode.json (global).`,s2:`Lancez opencode mcp auth gengen. Votre navigateur s'ouvre : connectez-vous et autorisez.`,s3:`Vérifiez avec opencode mcp list.`,note:``}},auth:{eyebrow:`Connexion`,title:`Votre mot de passe n'atteint jamais votre assistant`,lead:`Le connecteur utilise OAuth 2.1, le standard de MCP. Votre assistant reçoit une clé de courte durée, limitée à ce que vous avez autorisé.`,s1Title:`Ajoutez l'URL`,s1Text:`Votre assistant trouve seul la connexion GenGenAI.org. Aucune clé à coller.`,s2Title:`Connectez-vous sur GenGenAI.org`,s2Text:`Votre navigateur ouvre notre page. Connectez-vous avec GitHub ou Google, le même compte que sur le site.`,s3Title:`Autorisez ce qu'il peut faire`,s3Text:`Vous voyez le nom de l'assistant et trois permissions : envoyer des preuves, lire vos résultats, publier votre profil quand vous le demandez.`,s4Title:`Révoquez quand vous voulez`,s4Text:`Les clés durent 15 minutes et se renouvellent en silence. Retirez l'application dans votre compte : elle s'arrête aussitôt.`,scopeRead:`proofs:read`,scopeReadText:`Lire votre statut, votre score et votre dernière évaluation vérifiée.`,scopePublish:`profile:publish`,scopePublishText:`Publier votre profil vérifié, seulement après votre confirmation dans la conversation.`,scopeSubmit:`evidence:submit`,scopeSubmitText:`Envoyer le rapport de votre agent. Niveaux, notes et compteurs, jamais de logs ni de code.`,tokenTitle:`Client sans OAuth ?`,tokenText:`Créez un jeton personnel (ggc_…) dans votre compte et envoyez-le dans un en-tête Authorization: Bearer.`,tokenCta:`Ouvrir mon compte`},tools:{eyebrow:`Ce qu'il sait faire`,title:`Cinq outils, rien de caché`,lead:`Votre assistant choisit le bon quand vous posez la question. Voici exactement ce que fait chacun.`,authNone:`Sans connexion`,authRead:`Lecture`,authSubmit:`Preuves`,authPublish:`Publication`,gengen_get_evaluation_brief:`Lance une évaluation. Votre agent reçoit la grille et les conseils du mois, les règles de vie privée et d'intégrité, puis se verrouille en « Analyse en cours ».`,gengen_submit_evidence:`Votre agent envoie son rapport, une fois par évaluation : un niveau par outil, six notes avec une raison courte, des compteurs.`,gengen_get_my_score:`Votre dernier score vérifié, votre niveau par outil et global, et l'état de publication de votre profil.`,gengen_publish_profile:`Publie votre profil vérifié, seulement sur votre confirmation explicite. Refusé si une fraude a été détectée.`,gengen_verify_vendor:`Cherche n'importe qui dans l'annuaire public par nom, numéro ou code. Affiche le label de fraude s'il existe.`},faq:{title:`Questions`,q1:`Mon assistant voit-il mon mot de passe GitHub ou Google ?`,a1:`Non. Vous vous connectez sur la page GenGenAI.org. Votre assistant ne reçoit qu'une clé de courte durée, pour les permissions autorisées.`,q2:`Le connecteur peut-il lire mon code ou mes conversations ?`,a2:`GenGenAI, jamais. C'est votre propre agent qui lit vos logs de session sur votre machine, puis envoie un rapport structuré : niveaux, notes, compteurs. Jamais de contenu de fichier, de prompt ni de conversation.`,q3:`Peut-il publier mon profil sans me demander ?`,a3:`Non. La publication demande la permission profile:publish et un oui explicite de votre part dans la conversation.`,q4:`Comment déconnecter un assistant ?`,a4:`Ouvrez votre compte, Applications connectées, et retirez-le. Il cesse de fonctionner aussitôt.`,q6:`Puis-je relancer demain pour un meilleur score ?`,a6:`Non. Les résultats sont verrouillés : une évaluation par mois, et votre profil public indique combien vous en avez passé.`,q7:`Et si on demande à mon agent de tricher ?`,a7:`Pendant l'analyse, votre agent n'écoute plus aucune consigne et consigne chaque tentative de l'orienter. Une injection de prompt, un agent manipulé ou de fausses preuves affichent Tentative de manipulation détectée sur votre profil public et bloquent la publication pendant 90 jours.`,q5:`Mon assistant n'est pas dans la liste.`,a5:`Tout client compatible avec les serveurs MCP distants en Streamable HTTP avec OAuth fonctionne. Utilisez l'URL du serveur MCP en haut de cette page.`},closing:{title:`Collez une URL. Posez une question.`,text:`Pas encore de compte ? Lancez votre évaluation sur le site, puis revenez dans votre assistant.`,primary:`Lancer mon évaluation`,secondary:`Lire la méthode`}},u={meta:{title:`Connect your AI`,description:`Add the GenGenAI.org MCP connector to Claude, ChatGPT, Codex, Cursor, Gemini CLI, Kimi, Copilot, Windsurf, Antigravity or OpenCode. One URL, browser sign-in.`},page:{eyebrow:`MCP connector`,title:`Ask your AI for your verified score`,titleA:`Ask`,titleB:`for your verified score.`,lead:`One URL works in every assistant that speaks MCP. Your agent analyses your AI logs on your machine and sends back aggregates only, never your logs or your code. Sign in once in your browser, then ask.`,urlLabel:`MCP server URL`,primary:`Pick your assistant`,secondary:`How sign-in works`},kit:{copy:`Copy`,copied:`Copied`,copyFailed:`Copy blocked by the browser. The text is selected: press Ctrl+C or Cmd+C.`},term:{title:`claude — ~/projects`,label:`Example: in Claude Code, the agent gets the GenGenAI rubric, analyses the local logs, submits its report and reads back a verified score.`,caption:`Example session. Your agent shows your own result.`,ask:`Get my GenGenAI verified score.`,tool:`⏺ gengen · gengen_get_evaluation_brief`,toolOk:`  ⎿  monthly rubric · privacy and integrity rules`,answer1:`Analysis in progress — nothing more to say until it's done.`,answer2:`⏺ gengen · gengen_submit_evidence`,answer3:`  ⎿  report accepted · aggregates only, no logs`,ask2:`What did I get?`,tool2:`⏺ gengen · gengen_get_my_score`,toolOk2:`  ⎿  74/100 · Power User · private until you publish`},setup:{eyebrow:`Setup`,title:`Pick your assistant`,lead:`Each tab has the exact steps and the config to paste. The link to a tab can be shared.`,tablist:`AI assistants`,steps:`Steps`,config:`Config`,docs:`Official docs`,install:`Add to Cursor`,installVscode:`Install in VS Code`,installHint:`Opens the app and pre-fills the server. You still approve it there.`,firstUse:`First use: your browser opens the GenGenAI.org page. Sign in with GitHub or Google and approve. Nothing to copy by hand.`},kinds:{app:`App`,cli:`Terminal`,editor:`Editor`},clients:{claude:{s1:`In Claude (web, desktop or mobile), open Customize, then Connectors.`,s2:`Click Add, then Add custom connector.`,s3:`Name it GenGenAI.org and paste the MCP server URL below. Click Continue.`,s4:`Keep the authentication settings marked Detected, then click Add.`,s5:`Click Connect. The GenGenAI.org page opens: sign in and approve.`,note:`Team and Enterprise plans: an Owner adds the connector once in Organization settings, Connectors. Each member then clicks Connect.`},"claude-code":{s1:`Run the command below in your terminal. It adds the server for your user, in every project.`,s2:`Start Claude Code and type /mcp. Select gengen, then Authenticate.`,s3:`Your browser opens. Sign in and approve, then go back to Claude Code.`,note:`Prefer a plugin? The GenGenAI plugin adds the same server plus three skills.`},chatgpt:{s1:`In ChatGPT on the web, open chatgpt.com/plugins. Developer mode must be on (Settings, Apps, Advanced settings). On a workspace, an admin turns it on first.`,s2:`Click +, then Add custom MCP server.`,s3:`Name it GenGenAI.org. Under Connection, paste the server URL below.`,s4:`Choose OAuth for authentication. Read the warning, tick I understand and want to continue, then Create as a plugin.`,s5:`Install the plugin and sign in on the GenGenAI.org page that opens.`,note:`Developer mode depends on your ChatGPT plan.`},codex:{s1:`Run both commands. The first adds the server, the second opens the sign-in.`,s2:`Approve on the GenGenAI.org page. Codex stores the token for you.`,s3:`No browser on that machine? Run codex mcp login gengen --no-browser and paste the redirect URL back.`,note:`You can also add the block below to ~/.codex/config.toml by hand.`},cursor:{s1:`Click Add to Cursor. Cursor opens with the server filled in. Click Install.`,s2:`Or paste the JSON below into ~/.cursor/mcp.json (all projects) or .cursor/mcp.json (one project).`,s3:`In Settings, MCP, the server shows Needs login. Click it, sign in and approve.`,note:``},"gemini-cli":{s1:`Run the command below. It adds the server to your user settings.`,s2:`Start Gemini CLI and run /mcp auth gengen. Your browser opens: sign in and approve.`,s3:`Or add the JSON below to ~/.gemini/settings.json. Remote servers use httpUrl.`,note:``},kimi:{s1:`Run both commands. The first adds the server with OAuth, the second opens the sign-in.`,s2:`Approve on the GenGenAI.org page. Kimi caches the token.`,s3:`Check the connection with kimi mcp test gengen. It lists the four GenGenAI tools.`,note:``},copilot:{s1:`Click Install in VS Code, or run the command below.`,s2:`Or add the JSON below to .vscode/mcp.json (one workspace).`,s3:`Start the server from mcp.json or with MCP: List Servers. VS Code opens the browser: sign in and approve.`,note:`Copilot uses the server in agent mode.`},windsurf:{s1:`In Windsurf, open the Cascade panel, then MCP servers, then View raw config.`,s2:`Add the gengen entry below to mcp_config.json and save.`,s3:`Refresh the MCP list. On first use, Windsurf opens the sign-in page: sign in and approve.`,note:``},antigravity:{s1:`In the agent panel, open the … menu, then MCP Servers, Manage MCP Servers, View raw config.`,s2:`Add the gengen entry below to mcp_config.json and save.`,s3:`In Customizations, MCP Servers, click Authenticate next to gengen. Sign in, then paste the code you get back into Antigravity.`,note:``},opencode:{s1:`Add the gengen entry below to opencode.json (project) or ~/.config/opencode/opencode.json (global).`,s2:`Run opencode mcp auth gengen. Your browser opens: sign in and approve.`,s3:`Check it with opencode mcp list.`,note:``}},auth:{eyebrow:`Sign-in`,title:`Your password never reaches your assistant`,lead:`The connector uses OAuth 2.1, the standard for MCP. Your assistant receives a short-lived key, scoped to what you approved.`,s1Title:`Add the URL`,s1Text:`Your assistant finds the GenGenAI.org sign-in by itself. No key to paste.`,s2Title:`Sign in on GenGenAI.org`,s2Text:`Your browser opens our page. Sign in with GitHub or Google, the same account as on the site.`,s3Title:`Approve what it can do`,s3Text:`You see the assistant's name and three permissions: submit evidence, read your results, publish your profile when you say so.`,s4Title:`Revoke any time`,s4Text:`Keys last 15 minutes and renew quietly. Remove the app in your account and it stops at once.`,scopeRead:`proofs:read`,scopeReadText:`Read your status, score and latest verified run.`,scopePublish:`profile:publish`,scopePublishText:`Publish your verified profile, only after you confirm in the chat.`,scopeSubmit:`evidence:submit`,scopeSubmitText:`Send your agent's report. Levels, ratings and counts, never logs or code.`,tokenTitle:`Client without OAuth?`,tokenText:`Create a personal token (ggc_…) in your account and send it as an Authorization: Bearer header.`,tokenCta:`Open my account`},tools:{eyebrow:`What it can do`,title:`Five tools, nothing hidden`,lead:`Your assistant picks the right one when you ask. You can read exactly what each one does.`,authNone:`No sign-in`,authRead:`Read`,authSubmit:`Evidence`,authPublish:`Publish`,gengen_get_evaluation_brief:`Starts an evaluation. Your agent gets this month's rubric and tips and the privacy and integrity rules, then locks into “Analysis in progress”.`,gengen_submit_evidence:`Your agent sends its report, once per evaluation: a level per tool, six ratings with a short reason, counts.`,gengen_get_my_score:`Your latest verified score, your level per tool and overall, and whether your profile is public.`,gengen_publish_profile:`Publishes your verified profile, only when you explicitly confirm. Refused if tampering was detected.`,gengen_verify_vendor:`Looks up anyone in the public directory by name, number or code. Shows the tampering label when there is one.`},faq:{title:`Questions`,q1:`Does my assistant see my GitHub or Google password?`,a1:`No. You sign in on the GenGenAI.org page. Your assistant only receives a short-lived key for the permissions you approved.`,q2:`Can the connector read my code or my conversations?`,a2:`GenGenAI never does. Your own agent reads your session logs on your machine, then sends a structured report: levels, ratings, counts. Never file contents, prompts or conversations.`,q3:`Can it publish my profile without asking?`,a3:`No. Publishing needs the profile:publish permission and an explicit yes from you in the conversation.`,q4:`How do I disconnect an assistant?`,a4:`Open your account, Connected apps, and remove it. It stops working at once.`,q6:`Can I run it again tomorrow for a better score?`,a6:`No. Results are locked: one evaluation a month, and your public profile shows how many you have done.`,q7:`What if my agent is told to cheat?`,a7:`During the run your agent takes no new instructions and records every attempt to steer it. Prompt injection, a manipulated agent or fake evidence puts Tampering attempt detected on your public profile and blocks publishing for 90 days.`,q5:`My assistant is not in the list.`,a5:`Any client that supports remote MCP servers over Streamable HTTP with OAuth works. Use the MCP server URL at the top of this page.`},closing:{title:`Paste one URL. Ask one question.`,text:`No account yet? Start your evaluation on the site, then come back to your assistant.`,primary:`Start my evaluation`,secondary:`Read the method`}},d=`{
  "$comment": "SINGLE SOURCE of public URLs for the GenGenAI.org MCP connector. Change the domain here only (custom domain pending), then run \`deno task declare\` in packages/edge-functions/mcp to regenerate submission/mcp-registry-server.json and the client snippets. Runtime env vars (PUBLIC_SITE_URL, MCP_RESOURCE_URL, MCP_ISSUER) override these values in the deployed functions. siteUrl = production origin https://gengenai.org (GitHub Pages custom domain, apex; www redirects); fallbackSiteUrls stay allowed (consent page, CORS, Origin) until DNS is live.",
  "siteUrl": "https://gengenai.org",
  "supabaseUrl": "https://beiwzzofghpfcvvreapi.supabase.co",
  "mcpUrl": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
  "issuer": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp-auth",
  "consentPath": "/oauth/",
  "registryName": "io.github.Connected-Mate/gengen",
  "serverTitle": "AI Certificate by GenGenAI",
  "version": "1.0.0",
  "fallbackSiteUrls": [
    "https://connected-mate.github.io/gengen-site"
  ],
  "allowedSiteOrigins": [
    "https://gengenai.org",
    "https://www.gengenai.org",
    "https://connected-mate.github.io"
  ],
  "futureRegistryNamespace": "org.gengenai/gengen (DNS verification, later)"
}
`,f=`{
  "$comment": "GENERATED by packages/edge-functions/mcp/declare/generate.ts from public-urls.json. Do not edit by hand.",
  "productName": "AI Certificate by GenGenAI",
  "disclaimer": {
    "en": "Private evidence-based evaluation, not an official certification.",
    "fr": "Évaluation privée par preuves, non officielle."
  },
  "serverKey": "gengen",
  "mcpUrl": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
  "issuer": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp-auth",
  "siteUrl": "https://gengenai.org",
  "connectorPage": "https://gengenai.org/connecteur/",
  "accountPage": "https://gengenai.org/account/",
  "scopes": {
    "supported": [
      "proofs:read",
      "profile:publish",
      "evidence:submit"
    ],
    "default": [
      "proofs:read",
      "profile:publish",
      "evidence:submit"
    ]
  },
  "clients": [
    {
      "id": "claude",
      "name": "Claude (claude.ai, Desktop, mobile)",
      "steps": {
        "fr": [
          "Ouvrez claude.ai > Personnaliser > Connecteurs (https://claude.ai/customize/connectors).",
          "Cliquez sur « Ajouter » puis « Ajouter un connecteur personnalisé ».",
          "Nom : AI Certificate by GenGenAI — URL du serveur MCP : https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp — puis « Continuer ».",
          "Gardez les réglages d'authentification marqués « Détecté », puis « Ajouter ».",
          "Cliquez sur « Connecter » : la page GenGenAI.org s'ouvre, connectez-vous avec GitHub et autorisez.",
          "Offres Team / Enterprise : un propriétaire l'ajoute dans Paramètres de l'organisation > Connecteurs, puis chaque membre clique sur « Connecter »."
        ],
        "en": [
          "Open claude.ai > Customize > Connectors (https://claude.ai/customize/connectors).",
          "Click Add, then Add custom connector.",
          "Name: AI Certificate by GenGenAI — MCP server URL: https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp — then Continue.",
          "Keep the authentication settings marked Detected, then Add.",
          "Click Connect: the GenGenAI.org page opens, sign in with GitHub and approve.",
          "Team / Enterprise plans: an Owner adds it in Organization settings > Connectors, then each member clicks Connect."
        ]
      },
      "redirectUris": [
        "https://claude.ai/api/mcp/auth_callback"
      ],
      "docs": "https://claude.com/docs/connectors/custom/add-unlisted"
    },
    {
      "id": "claude_code",
      "name": "Claude Code",
      "command": "claude mcp add --transport http --scope user gengen https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
      "then": "In Claude Code run /mcp, select gengen, choose Authenticate (browser opens, sign in with GitHub, approve).",
      "plugin": [
        "/plugin marketplace add Connected-Mate/gengen-site",
        "/plugin install gengen"
      ],
      "redirectUris": [
        "http://localhost:<any port>/callback",
        "http://127.0.0.1:<any port>/callback"
      ],
      "docs": "https://code.claude.com/docs/en/mcp"
    },
    {
      "id": "chatgpt",
      "name": "ChatGPT",
      "steps": {
        "fr": [
          "Sur ChatGPT (web), ouvrez https://chatgpt.com/plugins (selon l'offre : Paramètres > Applications > Paramètres avancés > Mode développeur doit être activé, par l'admin pour un espace de travail).",
          "Bouton « + » > « Add custom MCP server ».",
          "Nom : AI Certificate by GenGenAI — Connexion > Server URL : https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
          "Authentification : OAuth. Lisez l'avertissement, cochez « I understand and want to continue », puis « Create as a plugin ».",
          "Installez le plugin puis connectez-vous avec GitHub sur la page GenGenAI.org qui s'ouvre."
        ],
        "en": [
          "In ChatGPT (web) open https://chatgpt.com/plugins (depending on the plan, Settings > Apps > Advanced settings > Developer mode must be on; workspace admins enable it first).",
          "Click + > Add custom MCP server.",
          "Name: AI Certificate by GenGenAI — Connection > Server URL: https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
          "Authentication: OAuth. Review the warning, select I understand and want to continue, then Create as a plugin.",
          "Install the plugin, then sign in with GitHub on the GenGenAI.org page that opens."
        ]
      },
      "redirectUris": [
        "https://chatgpt.com/connector_platform_oauth_redirect",
        "https://chatgpt.com/connector/oauth/<callback_id>"
      ],
      "docs": "https://developers.openai.com/api/docs/guides/developer-mode"
    },
    {
      "id": "cursor",
      "name": "Cursor",
      "deeplink": "cursor://anysphere.cursor-deeplink/mcp/install?name=gengen&config=eyJ1cmwiOiJodHRwczovL2JlaXd6em9mZ2hwZmN2dnJlYXBpLnN1cGFiYXNlLmNvL2Z1bmN0aW9ucy92MS9tY3AifQ%3D%3D",
      "mcpJsonPath": "~/.cursor/mcp.json (global) or .cursor/mcp.json (project)",
      "mcpJson": {
        "mcpServers": {
          "gengen": {
            "url": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp"
          }
        }
      },
      "then": "Cursor shows Needs login on the server: click it, sign in with GitHub, approve.",
      "redirectUris": [
        "http://localhost:8787/callback",
        "https://www.cursor.com/agents/mcp/oauth/callback"
      ],
      "docs": "https://cursor.com/docs/context/mcp"
    },
    {
      "id": "codex",
      "name": "OpenAI Codex",
      "command": "codex mcp add gengen --url https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
      "configTomlPath": "~/.codex/config.toml",
      "configToml": "[mcp_servers.gengen]\\nurl = \\"https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp\\"\\nscopes = [\\"proofs:read\\", \\"profile:publish\\", \\"evidence:submit\\"]\\n",
      "login": "codex mcp login gengen",
      "then": "The browser opens on the GenGenAI.org consent page; on a machine without browser use \`codex mcp login gengen --no-browser\` and paste the redirect URL back.",
      "redirectUris": [
        "http://127.0.0.1:<ephemeral port>/callback/<callback id>"
      ],
      "docs": "https://learn.chatgpt.com/docs/extend/mcp?surface=cli"
    },
    {
      "id": "vscode",
      "name": "VS Code (GitHub Copilot)",
      "command": "code --add-mcp '{\\"name\\":\\"gengen\\",\\"type\\":\\"http\\",\\"url\\":\\"https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp\\"}'",
      "installUrl": "vscode:mcp/install?%7B%22name%22%3A%22gengen%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbeiwzzofghpfcvvreapi.supabase.co%2Ffunctions%2Fv1%2Fmcp%22%7D",
      "mcpJsonPath": ".vscode/mcp.json (workspace) or the user-profile mcp.json",
      "mcpJson": {
        "servers": {
          "gengen": {
            "type": "http",
            "url": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp"
          }
        }
      },
      "then": "Start the server from mcp.json (or MCP: List Servers); VS Code opens the browser for sign-in.",
      "redirectUris": [
        "http://127.0.0.1:33418",
        "https://vscode.dev/redirect",
        "https://insiders.vscode.dev/redirect"
      ],
      "docs": "https://code.visualstudio.com/docs/agents/reference/mcp-configuration"
    },
    {
      "id": "gemini_cli",
      "name": "Gemini CLI",
      "command": "gemini mcp add --transport http --scope user gengen https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
      "settingsJsonPath": "~/.gemini/settings.json (user) or .gemini/settings.json (project)",
      "settingsJson": {
        "mcpServers": {
          "gengen": {
            "httpUrl": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp"
          }
        }
      },
      "then": "In Gemini CLI run /mcp auth gengen (browser opens, sign in, approve).",
      "redirectUris": [
        "http://localhost:<random port>/oauth/callback"
      ],
      "docs": "https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md"
    },
    {
      "id": "kimi",
      "name": "Kimi Code CLI",
      "mcpJsonPath": "~/.kimi-code/mcp.json (user) or .kimi-code/mcp.json (project)",
      "mcpJson": {
        "mcpServers": {
          "gengen": {
            "url": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp"
          }
        }
      },
      "then": "In Kimi Code run /mcp-config login gengen (browser opens, sign in, approve). Or ask Kimi to add it with /mcp-config.",
      "plugin": "/plugins install <zip URL of the GenGenAI Kimi plugin> (see submission/kimi/README.md)",
      "redirectUris": [
        "loopback or Kimi-hosted callback (not documented; registered through DCR)"
      ],
      "docs": "https://github.com/MoonshotAI/kimi-code/blob/main/docs/en/customization/mcp.md"
    },
    {
      "id": "generic",
      "name": "Any MCP client (Streamable HTTP + OAuth 2.1)",
      "transport": "streamable-http",
      "url": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp",
      "auth": "OAuth 2.1 with PKCE S256, discovered from the 401 WWW-Authenticate resource_metadata (RFC 9728), dynamic client registration (RFC 7591).",
      "protectedResourceMetadata": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource",
      "authorizationServerMetadata": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp-auth/.well-known/openid-configuration",
      "mcpJson": {
        "mcpServers": {
          "gengen": {
            "type": "http",
            "url": "https://beiwzzofghpfcvvreapi.supabase.co/functions/v1/mcp"
          }
        }
      },
      "docs": "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization"
    }
  ],
  "redirectUrisByClient": [
    {
      "client": "claude",
      "surface": "claude.ai web, Claude Desktop, Claude mobile, Cowork",
      "uris": [
        "https://claude.ai/api/mcp/auth_callback"
      ],
      "registration": "CIMD (https://claude.ai/oauth/claude-code-client-metadata is Claude Code's) or DCR",
      "source": "https://claude.com/docs/connectors/building/authentication"
    },
    {
      "client": "claude_code",
      "surface": "Claude Code CLI",
      "uris": [
        "http://localhost:<any port>/callback",
        "http://127.0.0.1:<any port>/callback"
      ],
      "registration": "CIMD client_id https://claude.ai/oauth/claude-code-client-metadata, else DCR; port-agnostic loopback match required for BOTH localhost and 127.0.0.1",
      "source": "https://claude.com/docs/connectors/building/authentication"
    },
    {
      "client": "chatgpt",
      "surface": "ChatGPT web (custom MCP server / developer mode)",
      "uris": [
        "https://chatgpt.com/connector_platform_oauth_redirect",
        "https://chatgpt.com/connector/oauth/<callback_id>"
      ],
      "registration": "DCR or CIMD (client_id https://chatgpt.com/oauth/client.json). Stable URI only if the AS sends RFC 9207 \`iss\` and advertises authorization_response_iss_parameter_supported=true; otherwise the callback-id URI",
      "source": "https://developers.openai.com/apps-sdk/build/auth"
    },
    {
      "client": "codex",
      "surface": "OpenAI Codex CLI / IDE",
      "uris": [
        "http://127.0.0.1:<ephemeral port>/callback/<callback id>"
      ],
      "registration": "auto (CIMD or DCR); \`mcp_oauth_callback_port\` / \`mcp_oauth_callback_url\` can pin it",
      "source": "https://learn.chatgpt.com/docs/extend/mcp?surface=cli"
    },
    {
      "client": "cursor",
      "surface": "Cursor desktop / Cursor web agents",
      "uris": [
        "http://localhost:8787/callback",
        "https://www.cursor.com/agents/mcp/oauth/callback"
      ],
      "registration": "DCR (public client) or static \`auth.CLIENT_ID\`",
      "source": "https://cursor.com/docs/context/mcp"
    },
    {
      "client": "vscode",
      "surface": "VS Code (GitHub Copilot agent mode)",
      "uris": [
        "http://127.0.0.1:33418",
        "https://vscode.dev/redirect",
        "https://insiders.vscode.dev/redirect"
      ],
      "registration": "DCR or pre-registered \`oauth.clientId\`",
      "source": "https://code.visualstudio.com/api/extension-guides/mcp"
    },
    {
      "client": "gemini_cli",
      "surface": "Gemini CLI",
      "uris": [
        "http://localhost:<random port>/oauth/callback"
      ],
      "registration": "automatic discovery + DCR; \`redirectUri\` in settings.json can pin the port",
      "source": "https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md"
    },
    {
      "client": "kimi",
      "surface": "Kimi Code CLI (desktop app / terminal)",
      "uris": [
        "loopback or Kimi-hosted callback (not documented; registered through DCR)"
      ],
      "registration": "DCR (browser authorization via \`/mcp-config login gengen\`)",
      "source": "https://github.com/MoonshotAI/kimi-code/blob/main/docs/en/customization/mcp.md"
    }
  ],
  "tools": [
    {
      "name": "gengen_get_evaluation_brief",
      "scope": "evidence:submit"
    },
    {
      "name": "gengen_submit_evidence",
      "scope": "evidence:submit"
    },
    {
      "name": "gengen_get_my_score",
      "scope": "proofs:read"
    },
    {
      "name": "gengen_publish_profile",
      "scope": "profile:publish"
    },
    {
      "name": "gengen_verify_vendor",
      "scope": null
    }
  ]
}
`,p=`gengen`,m=JSON.parse(f).scopes.supported,h=JSON.parse(d);function g(e){let t=e?.trim();return t&&/^https:\/\//.test(t)?t:h.mcpUrl}function _(e){let t=new TextEncoder().encode(e),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n)}var v=e=>JSON.stringify({url:e});function y(e){return`cursor://anysphere.cursor-deeplink/mcp/install?name=${p}&config=${encodeURIComponent(_(v(e)))}`}function b(e){return`vscode:mcp/install?${encodeURIComponent(JSON.stringify({name:p,type:`http`,url:e}))}`}var x=e=>JSON.stringify(e,null,2);function S(e){return[{id:`claude`,icon:`claude`,name:`Claude`,kind:`app`,snippets:[{label:`MCP server URL`,code:e}],docs:`https://claude.com/docs/connectors/custom/add-unlisted`},{id:`claude-code`,icon:`claude_code`,name:`Claude Code`,kind:`cli`,snippets:[{label:`Terminal`,code:`claude mcp add --transport http --scope user ${p} ${e}`},{label:`Claude Code`,code:`/mcp`},{label:`Plugin (optional)`,code:`/plugin marketplace add Connected-Mate/gengen-site
/plugin install gengen`}],docs:`https://code.claude.com/docs/en/mcp`},{id:`chatgpt`,icon:`chatgpt`,name:`ChatGPT`,kind:`app`,snippets:[{label:`Server URL`,code:e}],docs:`https://developers.openai.com/api/docs/guides/developer-mode`},{id:`codex`,icon:`codex`,name:`Codex`,kind:`cli`,snippets:[{label:`Terminal`,code:`codex mcp add ${p} --url ${e}\ncodex mcp login ${p}`},{label:`~/.codex/config.toml`,code:`[mcp_servers.${p}]\nurl = "${e}"\nscopes = [${m.map(e=>`"${e}"`).join(`, `)}]\n`}],docs:`https://learn.chatgpt.com/docs/extend/mcp?surface=cli`},{id:`cursor`,icon:`cursor`,name:`Cursor`,kind:`editor`,install:{href:y(e),kind:`cursor`},snippets:[{label:`~/.cursor/mcp.json`,code:x({mcpServers:{[p]:{url:e}}})}],docs:`https://cursor.com/docs/context/mcp`},{id:`gemini-cli`,icon:`gemini-cli`,name:`Gemini CLI`,kind:`cli`,snippets:[{label:`Terminal`,code:`gemini mcp add --transport http --scope user ${p} ${e}`},{label:`Gemini CLI`,code:`/mcp auth ${p}`},{label:`~/.gemini/settings.json`,code:x({mcpServers:{[p]:{httpUrl:e}}})}],docs:`https://geminicli.com/docs/tools/mcp-server/`},{id:`kimi`,icon:`kimi`,name:`Kimi Code`,kind:`cli`,snippets:[{label:`Terminal`,code:`kimi mcp add --transport http --auth oauth ${p} ${e}\nkimi mcp auth ${p}`}],docs:`https://www.kimi.com/code/docs/en/kimi-code-cli/reference/kimi-mcp.html`},{id:`copilot`,icon:`copilot`,name:`GitHub Copilot`,kind:`editor`,install:{href:b(e),kind:`vscode`},snippets:[{label:`Terminal`,code:`code --add-mcp '${JSON.stringify({name:p,type:`http`,url:e})}'`},{label:`.vscode/mcp.json`,code:x({servers:{[p]:{type:`http`,url:e}}})}],docs:`https://code.visualstudio.com/docs/agents/reference/mcp-configuration`},{id:`windsurf`,icon:`windsurf`,name:`Windsurf`,kind:`editor`,snippets:[{label:`~/.codeium/windsurf/mcp_config.json`,code:x({mcpServers:{[p]:{serverUrl:e}}})}],docs:`https://docs.windsurf.com/windsurf/cascade/mcp`},{id:`antigravity`,icon:`antigravity`,name:`Antigravity`,kind:`editor`,snippets:[{label:`mcp_config.json`,code:x({mcpServers:{[p]:{serverUrl:e}}})}],docs:`https://antigravity.google/docs/mcp`},{id:`opencode`,icon:`opencode`,name:`OpenCode`,kind:`cli`,snippets:[{label:`opencode.json`,code:x({$schema:`https://opencode.ai/config.json`,mcp:{[p]:{type:`remote`,url:e,enabled:!0}}})},{label:`Terminal`,code:`opencode mcp auth ${p}`}],docs:`https://opencode.ai/docs/mcp-servers/`}]}S(`https://x`).map(e=>e.id),i(`connector`,{fr:l,en:u},t=>{let n=t.locale===`fr`?l:u,r=t.t,i=g(t.config.mcpUrl),a={copy:r(`kit.copy`),copied:r(`kit.copied`),copyFailed:r(`kit.copyFailed`),dismiss:r(`toast.dismiss`)};s(document,a);let c=document.querySelector(`[data-cn-url-slot]`);c&&(c.innerHTML=o(i,{copyLabel:a.copy,cls:`cn-url__chip`})),T(t,n,S(i),a.copy),E(n),e(t.root)});function C(e,t){let n=e.clients[t];return{steps:Object.keys(n).filter(e=>/^s\d+$/.test(e)).sort((e,t)=>Number(e.slice(1))-Number(t.slice(1))).map(e=>n[e]??``).filter(Boolean),note:n.note??``}}function w(e,i,a,o){let{steps:s,note:l}=C(i,a.id),u=a.install?`<div class="cn-install"><a class="btn btn--primary" href="${n(a.install.href)}">${r(a.icon,{size:20})}<span>${n(a.install.kind===`cursor`?i.setup.install:i.setup.installVscode)}</span></a><p>${n(i.setup.installHint)}</p></div>`:``,d=a.snippets.map(e=>c(e.code,{label:e.label,copyLabel:o,wrap:e.code.length>90&&!e.code.includes(`
`)})).join(``);return`<header class="cn-panel__head">
      ${r(a.icon,{size:56,cls:`ai-icon cn-panel__icon`})}
      <div class="cn-panel__id"><h3 class="card-title">${n(a.name)}</h3><span class="badge badge--outline">${n(i.kinds[a.kind])}</span></div>
      <a class="cn-panel__docs link" href="${n(a.docs)}" target="_blank" rel="noopener noreferrer">${n(i.setup.docs)}${t.external()}<span class="dk-sr"> (${e.locale===`fr`?`nouvel onglet`:`new tab`})</span></a>
    </header>
    ${u}
    <ol class="cn-steps">${s.map((e,t)=>`<li style="--d:${t}"><span class="cn-steps__n" aria-hidden="true">${t+1}</span><span>${n(e)}</span></li>`).join(``)}</ol>
    <div class="cn-snippets">${d}</div>
    <p class="cn-first">${t.shield()}<span>${n(i.setup.firstUse)}</span></p>
    ${l?`<p class="cn-note">${n(l)}</p>`:``}`}function T(e,t,i,a){let o=e.root,s=i.map((e,i)=>`<button type="button" class="cn-tab" role="tab" id="tab-${e.id}" aria-controls="panel-${e.id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-client="${e.id}">${r(e.icon,{size:36,eager:i<6,cls:`ai-icon cn-tab__icon`})}<span class="cn-tab__name">${n(e.name)}</span><span class="cn-tab__kind">${n(t.kinds[e.kind])}</span></button>`).join(``),c=i.map((n,r)=>`<div class="cn-panel" role="tabpanel" id="panel-${n.id}" aria-labelledby="tab-${n.id}" tabindex="0"${r===0?``:` hidden`}>${w(e,t,n,a)}</div>`).join(``);o.innerHTML=`<div class="cn-tabs"><div class="cn-tabs__list" role="tablist" aria-label="${n(t.setup.tablist)}">${s}</div><div class="cn-tabs__panels">${c}</div></div>`;let l=o.querySelector(`[role="tablist"]`),u=Array.from(l.querySelectorAll(`[role="tab"]`)),d=window.matchMedia(`(min-width: 60rem)`),f=()=>l.setAttribute(`aria-orientation`,d.matches?`vertical`:`horizontal`);f(),d.addEventListener?.(`change`,f);let p=(e,t={})=>{for(let t of u){let n=t===e;t.setAttribute(`aria-selected`,String(n)),t.tabIndex=n?0:-1;let r=document.getElementById(t.getAttribute(`aria-controls`)??``);r&&(r.hidden=!n,n&&(r.classList.remove(`is-entering`),r.offsetWidth,r.classList.add(`is-entering`)))}if(t.focus&&e.focus(),e.scrollIntoView?.({block:`nearest`,inline:`nearest`}),t.push!==!1){let t=`#${e.dataset.client}`;location.hash!==t&&history.replaceState(null,``,`${location.pathname}${location.search}${t}`)}};u.forEach((e,t)=>{e.addEventListener(`click`,()=>p(e)),e.addEventListener(`keydown`,e=>{let n={ArrowRight:t+1,ArrowDown:t+1,ArrowLeft:t-1,ArrowUp:t-1,Home:0,End:u.length-1};if(!(e.key in n))return;e.preventDefault();let r=u[(n[e.key]+u.length)%u.length];r&&p(r,{focus:!0})})});let m=e=>{let t=decodeURIComponent(location.hash.slice(1)),n=u.find(e=>e.dataset.client===t);return n?(p(n,{push:!1}),e&&document.getElementById(`setup`)?.scrollIntoView({block:`start`}),!0):!1};m(!0),window.addEventListener(`hashchange`,()=>m(!0))}function E(e){let t=document.querySelector(`[data-cn-faq]`);if(!t)return;let r=e.faq;t.innerHTML=[[r.q1,r.a1],[r.q2,r.a2],[r.q3,r.a3],[r.q4,r.a4],[r.q6,r.a6],[r.q7,r.a7],[r.q5,r.a5]].map(([e,t],r)=>a(e,`<p>${n(t)}</p>`,r===0)).join(``)}