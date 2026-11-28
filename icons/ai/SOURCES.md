# Agent icon sources

Collected 2026-10-23. Each icon is the vendor's own shipped app icon (or, where noted, the vendor's own site tile), cropped to the tile, resized to 128x128 PNG + WebP, corners masked to a 22.5% rounded square. Artwork never recoloured or redrawn.
All names and logos are trademarks of their respective owners, used descriptively to identify compatible tools. No affiliation or endorsement implied.

| id | source | how obtained | trademark owner |
|---|---|---|---|
| claude-code | Claude desktop app 1.49585 (`/Applications/Claude.app`, `electron.icns`), downloaded from https://claude.com/download (the Claude Code "Download for macOS" button on https://claude.com/product/claude-code ships this app). Matches claude.ai apple-touch-icon. | app bundle icon | Anthropic, PBC |
| codex | Codex app icon: `app.icns` inside the OpenAI Codex macOS app (bundle id `com.openai.codex`, 26.1013.40934, installed locally; app now titled "ChatGPT" and its main icon is the ChatGPT blossom, this is the dedicated Codex icon still shipped in the bundle). Distributed via https://openai.com/codex/. Same artwork as the icon in the og:image of https://openai.com/index/introducing-the-codex-app/. | app bundle icon | OpenAI |
| opencode | https://github.com/anomalyco/opencode/blob/dev/packages/desktop/icons/prod/icon.png (OpenCode Desktop prod icon; identical to installed OpenCode.app 2.0.25, `ai.opencode.desktop`) | official repo asset | Anomaly (OpenCode) |
| kimi | Kimi Code desktop app 1.1.2 (`com.kimi.code.desktop`, `icon.icns`), official DMG from https://www.kimi.com/code ("Download for macOS" -> https://code.kimi.com/kimi-code/desktop/download/KimiCode-mac-arm64.dmg) | app bundle icon | Moonshot AI |
| cursor | Cursor app 3.19.13 (`/Applications/Cursor.app`, `Cursor.icns`); same tile as brand-logo-5 on https://cursor.com/brand | app bundle icon | Anysphere, Inc. |
| gemini-cli | https://geminicli.com/icon.png (Gemini CLI site icon, also shipped as `packages/vscode-ide-companion/assets/icon.png` in github.com/google-gemini/gemini-cli). Gemini CLI has no desktop app. | official site asset | Google LLC |
| antigravity | Google Antigravity app 2.26.0 (`com.google.antigravity`, `icon.icns`), official DMG linked from https://antigravity.google/download | app bundle icon | Google LLC |
| copilot | GitHub Copilot app 1.1.31 (`com.github.githubapp`, `icon.icns`), official DMG from https://github.com/features/ai/github-app (https://gh.io/copilot-app-mac -> github.com/github/app releases) | app bundle icon | GitHub, Inc. (Microsoft) |
| windsurf | https://windsurf.com/favicon_512.png (Windsurf brand tile, https://windsurf.com/brand). Note: since the rename, the Windsurf desktop download (windsurf.com/download -> devin.ai/download) installs "Devin Desktop" (Devin.app 3.10.67, bundle id still `com.exafunction.windsurf`) with the Devin hexagon icon; the Windsurf tile is kept so the label stays recognisable. | official site asset | Cognition AI, Inc. |

## Picker tiles (`tile/`)

`tile/<id>.{png,webp}` (120x120) are generated from the icons above by `site/make_tiles.py` so every agent sits on the same tile: one squircle (22.5 % radius) and the same optical padding. Claude Code, OpenCode, Cursor and Gemini CLI are full-bleed tiles and are only resized and re-masked. Codex, Kimi, Antigravity, Copilot and Windsurf are marks on a plain background: the mark is cut from its own background and re-centred, sized by area, on a tile of that same sampled background (Copilot's light vertical gradient included). No artwork is recoloured or redrawn.

## Copied into GenGenAI.org (apps/site/public/icons/ai)

Every file above (`<id>.{png,webp}` and `tile/<id>.{png,webp}`) was copied unchanged on 2026-11-28 from
github.com/Connected-Mate/imessage-connector, folder `docs/assets/icons/` (Alex Cormeraie's own repo, same sourcing rules).

| id | source | how obtained | trademark owner |
|---|---|---|---|
| chatgpt | ChatGPT macOS app 26.1120.41243 (`/Applications/ChatGPT.app`, bundle id `com.openai.codex`, `Resources/icon-chatgpt.icns`), official download https://openai.com/chatgpt/download/. Converted with `sips` to 128px (`chatgpt.png`) and 120px (`tile/chatgpt.png`); artwork not recoloured or redrawn. PNG only (no WebP). | app bundle icon | OpenAI |

Claude (claude.ai / Claude app) uses the `claude-code` icon: same artwork as the claude.ai apple-touch-icon (see above).
Gemini uses the `gemini-cli` icon (Google's own Gemini CLI site icon).

## Official Apple app icons (`apple/`), 2026-11-28

`apple/<id>-1024.{png,webp}` and `apple/<id>-256.{png,webp}` are the vendors' official Apple app icons, used by every AI icon on the site (tiles, cycle, marquee, badges, filter chips, connector tabs). App Store artwork comes from Apple's public iTunes Search/Lookup API (`https://itunes.apple.com/search?term=<name>&entity=software&country=us`), seller checked, `artworkUrl512` with `512x512bb` swapped for `1024x1024bb`. Tools with no App Store app use the icon shipped in the vendor's official macOS app or brand kit. Artwork is square, full-bleed and never recoloured or redrawn: macOS bundle icons are only cropped to their icon body (the transparent macOS margin removed) and the few transparent corner pixels filled with the tile's own edge colour; the iOS squircle is applied in CSS (`.ai-squircle` in `src/styles/components.css`). Resized with sharp 0.34.5 (lanczos3); WebP q86 (256) / q88 (1024). The older `tile/` and top-level files above are no longer referenced by the site.

| id | source | developer | trademark owner |
|---|---|---|---|
| claude | App Store "Claude by Anthropic" 1.261123.51, https://apps.apple.com/us/app/claude-by-anthropic/id6473753684 ; artwork https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/dd/20/d6/dd20d632-fc93-aa7f-ebfb-3ef74468496b/AppIcon-0-0-1x_U007epad-0-0-0-1-0-85-220.png/1024x1024bb.png | Anthropic PBC | Anthropic, PBC |
| claude-code | Same artwork as `claude`: Claude Code ships inside the Claude app (https://claude.com/download) and has no distinct official app icon. | Anthropic PBC | Anthropic, PBC |
| chatgpt | App Store "ChatGPT" 1.2026.321, https://apps.apple.com/us/app/chatgpt/id6448311069 ; artwork https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/04/d8/a7/04d8a7fa-77ca-bf40-12e4-5f32c94b8824/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-85-220.png/1024x1024bb.png | OpenAI OpCo, LLC | OpenAI |
| codex | No App Store app. Dedicated Codex icon `Contents/Resources/app.icns` (1024px) in the ChatGPT macOS app 26.1120.41243 (`/Applications/ChatGPT.app`, bundle id `com.openai.codex`), official download https://openai.com/codex/ ; extracted with `sips -s format png`. Kept distinct from ChatGPT. | OpenAI | OpenAI |
| gemini | App Store "Google Gemini" 1.2026.4570305, https://apps.apple.com/us/app/google-gemini/id6477489729 ; artwork https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/00/42/70/0042705c-df7a-cff7-d36e-bc19b959ee3e/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-0-0-85-220.png/1024x1024bb.png | Google LLC | Google LLC |
| gemini-cli | No app (CLI). https://geminicli.com/icon.png (1645px, Gemini CLI's official site icon, also in github.com/google-gemini/gemini-cli); edge inset 1.2 % so the squircle sits inside the tile. | Google LLC | Google LLC |
| copilot | GitHub Copilot app 1.5.0 (no App Store app), `GitHub Copilot.app/Contents/Resources/icon.icns` read from the official release https://github.com/github/app/releases/download/v1.5.0/GitHub-Copilot-darwin-arm64.zip (linked from https://github.com/features/ai/github-app); icon body cropped (100px macOS margin). Chosen over the Microsoft Copilot iOS icon because GenGenAI's "Copilot" is GitHub Copilot (coding). | GitHub, Inc. | GitHub, Inc. (Microsoft) |
| kimi | App Store "Kimi - Your Personal AI Agent" 3.2.1, https://apps.apple.com/us/app/kimi-your-personal-ai-agent/id6474233312 ; artwork https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ab/2f/10/ab2f10e8-fbc1-77a3-d92e-1fc67adf0146/AppIcon26-0-0-1x_U007epad-0-1-0-85-220.png/1024x1024bb.png (seller Beijing Moonshot Technology Co., Ltd, developer Moonshot AI) | Moonshot AI | Moonshot AI |
| cursor | No App Store app. `App Icons/PNG/APP_ICON_3D_DARK.png` (1024px, full-bleed app icon) from Cursor's official brand kit https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/brand/cursor-brand-assets.zip, linked from https://cursor.com/brand | Anysphere, Inc. | Anysphere, Inc. |
| windsurf | No App Store app. https://windsurf.com/favicon_512.png (Windsurf brand tile, https://windsurf.com/brand); transparent corners filled with its own background. The desktop download now installs "Devin Desktop", so the Windsurf tile is kept for recognition. | Cognition AI, Inc. | Cognition AI, Inc. |
| antigravity | No App Store app. `Antigravity.app/Contents/Resources/icon.icns` (512px max) read from the official build https://storage.googleapis.com/antigravity-public/antigravity-hub/2.36.0-5596661662220288/darwin-arm/Antigravity.zip (same build as the DMG on https://antigravity.google/download); icon body cropped (46px macOS margin). | Google LLC | Google LLC |
| opencode | No App Store app. https://raw.githubusercontent.com/anomalyco/opencode/dev/packages/desktop/icons/prod/icon.png (512px, OpenCode Desktop prod icon); transparent corners filled with its own edge colour. | Anomaly | Anomaly (OpenCode) |

Aliases: `claude` (Claude app, connector "Claude") -> `apple/claude-*`; `gemini` -> `apple/gemini-*` (Gemini app); `gemini_cli` -> `apple/gemini-cli-*`.
