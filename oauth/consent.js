// @ts-check
/**
 * GenGenAI.org — OAuth consent page of the MCP connector (self-contained, no build step).
 *
 *   <site>/oauth/?request=<id>&lang=fr|en   consent for one authorization request
 *   <site>/oauth/?lang=fr|en                "Applications connectées" (list + revoke)
 *
 * Contract: packages/edge-functions/mcp/auth-contract.ts (ConsentDetails, GrantView,
 * ConsentDecisionResponse, AuthErrorEnvelope). Identity: Supabase Auth with GitHub or Google, PKCE,
 * exchanged on THIS page (detectSessionInUrl), so it does not depend on the site's callback.
 * Every untrusted string (client name, host, login) is written with textContent, never HTML.
 */

/** Product name shown in titles and the wordmark (always with the disclaimer line). */
export const PRODUCT_NAME = "AI Certificate by GenGenAI";
export const SUPABASE_ESM_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/+esm";
export const AUTH_STORAGE_KEY = "gengen-auth";
const DEFAULTS = {
  supabaseUrl: "https://beiwzzofghpfcvvreapi.supabase.co",
  supabaseAnonKey: "",
  issuer: "",
};
const MAX_NAME = 120;
const TIMEOUT_MS = 20000;

/** @typedef {"fr"|"en"} Locale */
/** @typedef {"claude"|"chatgpt"|"cursor"|"codex"|"vscode"|"other"} KnownClient */

// ---------------------------------------------------------------------------
// Strings
// ---------------------------------------------------------------------------

export const STRINGS = {
  fr: {
    skip: "Aller au contenu",
    langOther: "English",
    langOtherCode: "en",
    themeSystem: "Thème : automatique",
    themeLight: "Thème : clair",
    themeDark: "Thème : sombre",
    home: "AI Certificate by GenGenAI, accueil",
    disclaimer: "Évaluation privée par preuves, non officielle.",
    titleConsent: "Autoriser une application",
    titleGrants: "Applications connectées",
    demoBanner: "Mode démo",
    demoBannerText: "données d'exemple, aucun compte réel n'est connecté.",
    demoDisabled: "Mode démo : les boutons sont désactivés, aucune vraie application n'est connectée.",
    demoSampleName: "Claude (exemple)",
    loading: "Chargement…",
    eyebrow: "Connecteur MCP",
    signedOutTitle: "Une application veut se connecter à votre compte",
    signedOutText:
      "Un assistant d'IA (par exemple Claude, ChatGPT ou Cursor) demande à accéder à votre compte GenGenAI.org. Connectez-vous avec GitHub ou Google pour voir de quelle application il s'agit et choisir d'autoriser ou non.",
    signedOutNote: "Rien n'est autorisé tant que vous n'avez pas cliqué sur « Autoriser ».",
    grantsSignedOutText: "Connectez-vous avec GitHub ou Google pour voir les assistants d'IA qui ont accès à votre compte GenGenAI.org et retirer un accès.",
    continueGithub: "Continuer avec GitHub",
    continueGoogle: "Continuer avec Google",
    signInCancelled: "Connexion annulée. Vous pouvez réessayer quand vous voulez.",
    signInFailed: "La connexion n'a pas abouti. Réessayez.",
    switchNoticeTitle: "Vous êtes déconnecté de GenGenAI.org.",
    switchNoticeText: "{provider} vous reconnecte souvent automatiquement au même compte. Pour en choisir un autre :",
    switchStep1: "déconnectez-vous de {host}",
    switchStep2: "revenez sur cet onglet et cliquez sur « Continuer avec {provider} ».",
    asks: "demande l'accès à votre compte GenGenAI.org",
    recognized: "Application reconnue : {label}",
    returnsTo: "Après votre choix, vous reviendrez vers {host}.",
    localApp: "Application locale sur cet ordinateur",
    unverifiedTitle: "Application non vérifiée",
    unverifiedText:
      "GenGenAI.org ne peut pas confirmer qui publie cette application. Votre choix sera envoyé à {host}. N'autorisez que si vous venez de lancer cette connexion vous-même.",
    impersonationText:
      "Elle se présente comme {label}, mais renvoie vers {host}, qui n'est pas l'adresse officielle de {label}. N'autorisez que si vous venez de lancer cette connexion vous-même.",
    accountLabel: "Compte {provider} connecté",
    notYou: "Ce n'est pas vous ? Changer de compte",
    willAllow: "Elle pourra :",
    alreadyGranted: "Vous avez déjà autorisé cette application avec ces accès. Autoriser à nouveau la reconnecte simplement.",
    revokeLater: "Vous pourrez retirer cet accès à tout moment dans",
    revokeLaterLink: "Applications connectées",
    approve: "Autoriser",
    deny: "Refuser",
    approving: "Autorisation en cours…",
    denying: "Refus en cours…",
    approvedTitle: "Accès autorisé",
    approvedText: "Retour vers {name}… Vous pouvez fermer cet onglet une fois l'application rouverte.",
    deniedTitle: "Accès refusé",
    deniedText: "{name} n'a reçu aucun accès. Vous pouvez fermer cet onglet.",
    nothingHappens: "Rien ne se passe ?",
    continueToApp: "Revenir à l'application",
    grantsLead: "Les assistants d'IA qui peuvent accéder à votre compte GenGenAI.org par le connecteur MCP.",
    grantsCount: "{n} application connectée",
    grantsCountMany: "{n} applications connectées",
    connectedSince: "Connectée le {date}",
    lastUsed: "Dernière utilisation : {date}",
    neverUsed: "Jamais utilisée",
    revoke: "Révoquer l'accès",
    revokeAria: "Révoquer l'accès de {name}",
    revokeConfirmTitle: "Révoquer l'accès de {name} ?",
    revokeConfirmText: "Elle ne pourra plus lire vos évaluations ni agir pour vous. Pour la reconnecter, il faudra l'autoriser à nouveau.",
    cancel: "Annuler",
    revoked: "Accès de {name} révoqué.",
    privateRepos: "Connecter des dépôts privés",
    privateReposHint: "Laissez GenGenAI.org vérifier votre travail dans des dépôts privés, en lecture seule, sans lire votre code.",
    emptyTitle: "Aucune application connectée",
    emptyText: "Pour connecter Claude, ChatGPT ou Cursor, ajoutez le connecteur GenGenAI.org dans votre assistant.",
    emptyLink: "Voir comment connecter",
    signOut: "Se déconnecter",
    retry: "Réessayer",
    retryIn: "Réessayer dans {s} s",
    signInAgain: "Se reconnecter",
    signedInWith: "Connecté avec {provider}",
    backToApp: "Relancez la connexion depuis votre application.",
    framedTitle: "Ouvrez cette page dans son propre onglet",
    framedText: "Pour votre sécurité, l'autorisation ne peut pas se faire dans une page intégrée.",
    framedLink: "Ouvrir dans un nouvel onglet",
    scopes: {
      "proofs:read": { title: "Lire vos évaluations", text: "Voir votre score et les résultats de votre évaluation." },
      "evidence:submit": {
        title: "Envoyer les preuves collectées par votre agent",
        text: "Votre agent de code envoie une analyse anonymisée de votre façon de travailler avec l’IA (niveaux, scores de grille, compteurs) — jamais votre code, vos journaux ni vos données personnelles.",
      },
      "profile:publish": { title: "Publier votre profil vérifié", text: "Publier votre profil vérifié GenGenAI.org, uniquement quand vous le confirmez." },
    },
    errors: {
      session_invalid: { title: "Session expirée", text: "Votre session GenGenAI.org a expiré. Reconnectez-vous pour continuer." },
      identity_required: { title: "Connectez-vous avec GitHub ou Google", text: "Le connecteur GenGenAI.org fonctionne avec un compte GitHub ou Google. Connectez-vous avec l'un des deux pour continuer." },
      request_bound_to_other_user: { title: "Demande ouverte avec un autre compte", text: "Cette demande a été commencée avec un autre compte. Changez de compte ou relancez la connexion depuis votre application." },
      request_not_found: { title: "Demande introuvable", text: "Ce lien d'autorisation n'existe pas ou n'est plus valable. Relancez la connexion depuis votre application." },
      request_expired: { title: "Demande expirée", text: "Une demande d'autorisation est valable 10 minutes. Relancez la connexion depuis votre application." },
      request_already_used: { title: "Demande déjà traitée", text: "Vous avez déjà répondu à cette demande. Si l'application n'est pas connectée, relancez la connexion depuis celle-ci." },
      rate_limited: { title: "Trop de tentatives", text: "Patientez un instant avant de réessayer." },
      grant_not_found: { title: "Accès déjà retiré", text: "Cet accès n'existe plus." },
      offline: { title: "Hors ligne", text: "Vous semblez hors ligne. Vérifiez votre connexion puis réessayez." },
      network: { title: "Serveur injoignable", text: "Impossible de joindre GenGenAI.org. Vérifiez votre connexion puis réessayez." },
      timeout: { title: "Réponse trop lente", text: "Le serveur met trop de temps à répondre. Réessayez." },
      server: { title: "Service indisponible", text: "Le service est momentanément indisponible. Réessayez dans quelques instants." },
      invalid_response: { title: "Réponse inattendue", text: "La réponse du serveur est inattendue. Réessayez." },
      missing_request: { title: "Lien incomplet", text: "Ce lien d'autorisation est incomplet. Relancez la connexion depuis votre application." },
      load_failed: { title: "Chargement impossible", text: "Un élément de la page n'a pas pu se charger. Vérifiez votre connexion puis réessayez." },
      unknown: { title: "Une erreur est survenue", text: "Une erreur inattendue est survenue. Réessayez." },
    },
  },
  en: {
    skip: "Skip to content",
    langOther: "Français",
    langOtherCode: "fr",
    themeSystem: "Theme: automatic",
    themeLight: "Theme: light",
    themeDark: "Theme: dark",
    home: "AI Certificate by GenGenAI, home",
    disclaimer: "Private evidence-based evaluation, not an official certification.",
    titleConsent: "Authorise an app",
    titleGrants: "Connected apps",
    demoBanner: "Demo mode",
    demoBannerText: "sample data, no real account is connected.",
    demoDisabled: "Demo mode: buttons are disabled, no real app is connected.",
    demoSampleName: "Claude (sample)",
    loading: "Loading…",
    eyebrow: "MCP connector",
    signedOutTitle: "An app wants to connect to your account",
    signedOutText:
      "An AI assistant (for example Claude, ChatGPT or Cursor) is asking to access your GenGenAI.org account. Sign in with GitHub or Google to see which app it is and choose whether to allow it.",
    signedOutNote: "Nothing is allowed until you click “Allow”.",
    grantsSignedOutText: "Sign in with GitHub or Google to see which AI assistants can access your GenGenAI.org account and remove access.",
    continueGithub: "Continue with GitHub",
    continueGoogle: "Continue with Google",
    signInCancelled: "Sign-in cancelled. You can try again any time.",
    signInFailed: "Sign-in did not complete. Please retry.",
    switchNoticeTitle: "You are signed out of GenGenAI.org.",
    switchNoticeText: "{provider} often signs you back in to the same account automatically. To choose another one:",
    switchStep1: "sign out of {host}",
    switchStep2: "come back to this tab and click “Continue with {provider}”.",
    asks: "is asking to access your GenGenAI.org account",
    recognized: "Recognised app: {label}",
    returnsTo: "After you choose, you will return to {host}.",
    localApp: "Local app on this computer",
    unverifiedTitle: "Unverified app",
    unverifiedText:
      "GenGenAI.org cannot confirm who publishes this app. Your choice will be sent to {host}. Only allow it if you just started this connection yourself.",
    impersonationText:
      "It presents itself as {label}, but returns to {host}, which is not {label}'s official address. Only allow it if you just started this connection yourself.",
    accountLabel: "Connected {provider} account",
    notYou: "Not you? Switch account",
    willAllow: "It will be able to:",
    alreadyGranted: "You already allowed this app with the same access. Allowing again simply reconnects it.",
    revokeLater: "You can remove this access at any time in",
    revokeLaterLink: "Connected apps",
    approve: "Allow",
    deny: "Deny",
    approving: "Allowing…",
    denying: "Denying…",
    approvedTitle: "Access allowed",
    approvedText: "Returning to {name}… You can close this tab once the app is back.",
    deniedTitle: "Access denied",
    deniedText: "{name} received no access. You can close this tab.",
    nothingHappens: "Nothing happening?",
    continueToApp: "Return to the app",
    grantsLead: "AI assistants that can access your GenGenAI.org account through the MCP connector.",
    grantsCount: "{n} connected app",
    grantsCountMany: "{n} connected apps",
    connectedSince: "Connected on {date}",
    lastUsed: "Last used: {date}",
    neverUsed: "Never used",
    revoke: "Revoke access",
    revokeAria: "Revoke access for {name}",
    revokeConfirmTitle: "Revoke access for {name}?",
    revokeConfirmText: "It will no longer read your evaluations or act for you. To reconnect it, you will need to allow it again.",
    cancel: "Cancel",
    revoked: "Access for {name} revoked.",
    privateRepos: "Connect private repositories",
    privateReposHint: "Let GenGenAI.org verify your work in private repositories, read-only, without reading your code.",
    emptyTitle: "No connected apps",
    emptyText: "To connect Claude, ChatGPT or Cursor, add the GenGenAI.org connector in your assistant.",
    emptyLink: "See how to connect",
    signOut: "Sign out",
    retry: "Retry",
    retryIn: "Retry in {s} s",
    signInAgain: "Sign in again",
    signedInWith: "Signed in with {provider}",
    backToApp: "Start the connection again from your app.",
    framedTitle: "Open this page in its own tab",
    framedText: "For your security, authorisation cannot happen inside an embedded page.",
    framedLink: "Open in a new tab",
    scopes: {
      "proofs:read": { title: "Read your evaluations", text: "See your score and evaluation results." },
      "evidence:submit": {
        title: "Submit evidence collected by your agent",
        text: "Your coding agent sends an anonymised analysis of how you work with AI (levels, rubric scores, counts) — never your code, logs or personal data.",
      },
      "profile:publish": { title: "Publish your verified profile", text: "Publish your GenGenAI.org verified profile, only when you confirm it." },
    },
    errors: {
      session_invalid: { title: "Session expired", text: "Your GenGenAI.org session has expired. Sign in again to continue." },
      identity_required: { title: "Sign in with GitHub or Google", text: "The GenGenAI.org connector works with a GitHub or Google account. Sign in with one of them to continue." },
      request_bound_to_other_user: { title: "Request opened with another account", text: "This request was started with another account. Switch account or start the connection again from your app." },
      request_not_found: { title: "Request not found", text: "This authorisation link does not exist or is no longer valid. Start the connection again from your app." },
      request_expired: { title: "Request expired", text: "An authorisation request is valid for 10 minutes. Start the connection again from your app." },
      request_already_used: { title: "Request already handled", text: "You already answered this request. If the app is not connected, start the connection again from it." },
      rate_limited: { title: "Too many attempts", text: "Please wait a moment before trying again." },
      grant_not_found: { title: "Access already removed", text: "This access no longer exists." },
      offline: { title: "Offline", text: "You seem to be offline. Check your connection and retry." },
      network: { title: "Server unreachable", text: "Could not reach GenGenAI.org. Check your connection and retry." },
      timeout: { title: "Slow response", text: "The server is taking too long to respond. Please retry." },
      server: { title: "Service unavailable", text: "The service is temporarily unavailable. Try again in a moment." },
      invalid_response: { title: "Unexpected response", text: "The server sent an unexpected response. Please retry." },
      missing_request: { title: "Incomplete link", text: "This authorisation link is incomplete. Start the connection again from your app." },
      load_failed: { title: "Could not load", text: "Part of the page could not load. Check your connection and retry." },
      unknown: { title: "Something went wrong", text: "Something unexpected went wrong. Please retry." },
    },
  },
};

/** @type {Record<KnownClient, string>} */
const KNOWN_LABELS = {
  claude: "Claude",
  chatgpt: "ChatGPT",
  cursor: "Cursor",
  codex: "OpenAI Codex",
  vscode: "VS Code",
  other: "",
};

/** Codes whose request cannot succeed again (no retry button). */
const FINAL_CODES = new Set(["request_not_found", "request_expired", "request_already_used", "missing_request"]);
/** Codes that need a new sign-in. `github_required` is the legacy alias of `identity_required`. */
const SIGNIN_CODES = new Set(["session_invalid", "identity_required"]);
/** Sign-in providers accepted by mcp-auth (contract SIGN_IN_PROVIDERS). */
export const SIGN_IN_PROVIDERS = /** @type {const} */ (["github", "google"]);
export const PROVIDER_INFO = {
  github: { label: "GitHub", logoutUrl: "https://github.com/logout", logoutHost: "github.com" },
  google: { label: "Google", logoutUrl: "https://accounts.google.com/Logout", logoutHost: "accounts.google.com" },
};
/** Default site links (English-first site: EN at the root, FR under /fr/). Overridable in the config block. */
export const DEFAULT_LINKS = {
  en: { home: "../", connector: "../connector/" },
  fr: { home: "../fr/", connector: "../fr/connecteur/" },
};

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

/** @param {string} text @param {Record<string, string|number>} [vars] */
export function fill(text, vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m));
}

/** Untrusted name -> safe display text (control chars removed, length capped). */
export function displayName(raw, fallback = "?") {
  const s = String(raw ?? "")
    .replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!s) return fallback;
  return s.length > MAX_NAME ? `${s.slice(0, MAX_NAME - 1)}…` : s;
}

/**
 * Client name for display: drops a Claude Code plugin suffix such as "(plugin:gengen:gengen)" or
 * "plugin:gengen:gengen", then applies displayName (control chars, length cap).
 */
export function clientDisplayName(raw, fallback = "?") {
  const cleaned = String(raw ?? "")
    .replace(/\(\s*plugin:[^()]*\)/gi, " ")
    .replace(/(^|\s)plugin:[^\s()]+/gi, " ");
  return displayName(cleaned, fallback);
}

/** @param {unknown} v @returns {v is KnownClient} */
function isKnown(v) {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(KNOWN_LABELS, v);
}

/**
 * Accepts the URL the server tells us to navigate to. Refuses script-capable schemes.
 * @param {unknown} value
 */
export function safeRedirect(value) {
  if (typeof value !== "string" || !value || value.length > 4096) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const proto = url.protocol.toLowerCase();
  if (["javascript:", "data:", "vbscript:", "file:", "blob:", "about:"].includes(proto)) return null;
  return url.href;
}

/** Reads the JSON config block and fills the defaults. */
export function readConfig(doc) {
  return parseConfig(doc.getElementById("gg-oauth-config")?.textContent ?? "");
}

/** Parses the config JSON text (the #gg-oauth-config block) and fills the defaults. */
export function parseConfig(text) {
  /** @type {{supabaseUrl?: string, supabaseAnonKey?: string, issuer?: string}} */
  let raw = {};
  if (text) {
    try {
      raw = JSON.parse(text);
    } catch {
      raw = {};
    }
  }
  if (!raw || typeof raw !== "object") raw = {};
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  const supabaseUrl = (str(raw.supabaseUrl) || DEFAULTS.supabaseUrl).replace(/\/+$/, "");
  const supabaseAnonKey = str(raw.supabaseAnonKey);
  const issuer = (str(raw.issuer) || `${supabaseUrl}/functions/v1/mcp-auth`).replace(/\/+$/, "");
  const links = { en: { ...DEFAULT_LINKS.en }, fr: { ...DEFAULT_LINKS.fr } };
  const rawLinks = /** @type {any} */ (raw).links;
  for (const loc of /** @type {const} */ (["en", "fr"])) {
    for (const key of /** @type {const} */ (["home", "connector"])) {
      const v = rawLinks?.[loc]?.[key];
      // Same-site relative or absolute paths only (no scheme, no protocol-relative URL).
      if (typeof v === "string" && /^(\.{0,2}\/)[^\s]*$/.test(v) && !v.startsWith("//")) links[loc][key] = v;
    }
  }
  return { supabaseUrl, supabaseAnonKey, issuer, mode: supabaseUrl && supabaseAnonKey ? "live" : "demo", links };
}

/** Storage that never persists GitHub provider tokens; falls back to memory when blocked. */
export function safeStorage(win) {
  /** @type {Map<string,string>} */
  const mem = new Map();
  let ls = null;
  try {
    ls = win.localStorage;
    ls.setItem("__gg_probe__", "1");
    ls.removeItem("__gg_probe__");
  } catch {
    ls = null;
  }
  const strip = (value) => {
    try {
      const o = JSON.parse(value);
      if (o && typeof o === "object" && !Array.isArray(o)) {
        delete o.provider_token;
        delete o.provider_refresh_token;
        return JSON.stringify(o);
      }
    } catch {
      /* not JSON (PKCE verifier) */
    }
    return value;
  };
  return {
    getItem: (k) => {
      try {
        return ls ? ls.getItem(k) : (mem.get(k) ?? null);
      } catch {
        return mem.get(k) ?? null;
      }
    },
    setItem: (k, v) => {
      const out = strip(String(v));
      try {
        if (ls) ls.setItem(k, out);
        else mem.set(k, out);
      } catch {
        mem.set(k, out);
      }
    },
    removeItem: (k) => {
      mem.delete(k);
      try {
        ls?.removeItem(k);
      } catch {
        /* ignore */
      }
    },
  };
}

export class ConsentError extends Error {
  /** @param {string} code @param {{status?: number, retryAfter?: number|null, message?: string, messageEn?: string}} [init] */
  constructor(code, init = {}) {
    super(code);
    this.code = code;
    this.status = init.status ?? 0;
    this.retryAfter = init.retryAfter ?? null;
    this.serverFr = init.message ?? "";
    this.serverEn = init.messageEn ?? "";
  }
}

/** Server codes of other pages (GitHub App linking, method-v21-contract.ts) kept as-is by codeFor. */
export const EXTRA_KNOWN_CODES = ["github_identity_mismatch", "github_identity_required", "installation_not_owned", "github_app_unavailable"];

/** Maps an HTTP failure to one of our codes (server code wins when we know it). */
function codeFor(status, serverCode) {
  const known = [
    "session_invalid",
    "identity_required",
    "request_bound_to_other_user",
    "request_not_found",
    "request_expired",
    "request_already_used",
    "rate_limited",
    "grant_not_found",
    ...EXTRA_KNOWN_CODES,
  ];
  if (serverCode === "github_required") return "identity_required";
  if (typeof serverCode === "string" && known.includes(serverCode)) return serverCode;
  if (status === 401) return "session_invalid";
  if (status === 403) return "identity_required";
  if (status === 404) return "request_not_found";
  if (status === 409) return "request_already_used";
  if (status === 410) return "request_expired";
  if (status === 429) return "rate_limited";
  if (status >= 500) return "server";
  return "unknown";
}

function retryAfterOf(res) {
  const raw = res.headers?.get?.("retry-after");
  if (!raw) return null;
  const n = Number(raw);
  if (Number.isFinite(n) && n >= 0) return Math.min(Math.ceil(n), 300);
  const d = Date.parse(raw);
  return Number.isFinite(d) ? Math.max(0, Math.min(300, Math.round((d - Date.now()) / 1000))) : null;
}

// ---------------------------------------------------------------------------
// DOM builder (textContent only for strings)
// ---------------------------------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";
export const ICONS = {
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  alert: '<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 10v4M12 17h.01"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.2 3 7.8 7 9.5 4-1.7 7-5.3 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4"/>',
  inbox: '<path d="M3.5 13.5 6 5h12l2.5 8.5V19H3.5v-5.5Z"/><path d="M3.5 13.5H9a3 3 0 0 0 6 0h5.5"/>',
};
/** Original glyphs (not vendor logos), white on the coloured tile. */
export const GLYPHS = {
  claude: '<path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
  chatgpt: '<path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  codex: '<path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8.6 9.6 2.6 2.4-2.6 2.4M12.8 15h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  cursor: '<path d="M6 3.8 18.6 12l-5.7 1.2L10 18.8 6 3.8Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  vscode: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  // Google "G" (sign-in button branding guidelines: the multicolour G on a neutral button).
  google:
    '<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1 11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"/>',
  github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
};

/** @param {Document} doc */
export function makeH(doc) {
  /**
   * @param {string} tag
   * @param {Record<string, any>|null} [attrs]
   * @param {...any} children
   * @returns {HTMLElement}
   */
  return function h(tag, attrs, ...children) {
    const node = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs ?? {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = String(v);
      else if (k === "text") node.textContent = String(v);
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : String(v));
    }
    for (const c of children.flat()) {
      if (c === null || c === undefined || c === false) continue;
      node.append(typeof c === "string" ? doc.createTextNode(c) : c);
    }
    return node;
  };
}

/** Trusted static SVG markup only (from ICONS / GLYPHS constants). */
export function svgIcon(doc, inner, cls = "") {
  const svg = doc.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  if (cls) svg.setAttribute("class", cls);
  svg.innerHTML = inner;
  return svg;
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

/**
 * @typedef {object} Deps
 * @property {Document} [doc]
 * @property {Window & typeof globalThis} [win]
 * @property {typeof fetch} [fetchImpl]
 * @property {(url: string) => void} [navigate]
 * @property {(cfg: {supabaseUrl: string, supabaseAnonKey: string, storage: any}) => Promise<any>} [createClient]
 * @property {() => number} [now]
 * @property {{supabaseUrl: string, supabaseAnonKey: string, issuer: string, mode: string, links?: Record<string, {home: string, connector: string}>}} [config]
 */

/** Entry point used by index.html. Returns the controller (tests). @param {Deps} [deps] */
export async function boot(deps = {}) {
  const doc = deps.doc ?? document;
  const win = deps.win ?? /** @type {any} */ (doc.defaultView ?? window);
  const app = new ConsentApp(doc, win, deps);
  await app.start();
  return app;
}

export class ConsentApp {
  /** @param {Document} doc @param {any} win @param {Deps} deps */
  constructor(doc, win, deps) {
    this.doc = doc;
    this.win = win;
    this.h = makeH(doc);
    this.fetch = deps.fetchImpl ?? win.fetch.bind(win);
    this.navigate = deps.navigate ?? ((url) => win.location.assign(url));
    this.now = deps.now ?? (() => Date.now());
    this.createClientDep = deps.createClient;
    this.config = deps.config ?? readConfig(doc);
    const url = new URL(win.location.href);
    this.params = url.searchParams;
    /** @type {Locale} */
    this.locale = this.params.get("lang") === "fr" ? "fr" : "en";
    this.requestId = (this.params.get("request") ?? "").trim();
    this.hasRequestParam = this.params.has("request");
    this.s = STRINGS[this.locale];
    this.root = /** @type {HTMLElement} */ (doc.getElementById("gg-oauth-root"));
    this.status = doc.querySelector("[data-gg-status]");
    /** @type {any} */
    this.supabase = null;
    this.busy = false;
  }

  /** @returns {string} "consent" | "grants" (subclasses add their own) */
  get mode() {
    return this.hasRequestParam ? "consent" : "grants";
  }

  /** Same page, current origin and path (works under any base path), with request + lang only. */
  selfUrl(extra = {}) {
    const loc = this.win.location;
    const q = new URLSearchParams();
    if (this.hasRequestParam) q.set("request", this.requestId);
    q.set("lang", this.locale);
    for (const [k, v] of Object.entries(extra)) q.set(k, v);
    return `${loc.origin}${loc.pathname}?${q.toString()}`;
  }

  async start() {
    this.applyChrome();
    if (this.isFramed()) return this.renderFramed();
    if (this.config.mode !== "live") return this.startDemo();
    const authError = this.params.get("error_description") || this.params.get("error");
    let client;
    try {
      client = await this.getClient();
    } catch {
      return this.renderError(new ConsentError("load_failed"), () => this.win.location.reload());
    }
    let session = null;
    try {
      const { data } = await client.auth.getSession(); // waits for the PKCE exchange (detectSessionInUrl)
      session = data?.session ?? null;
    } catch {
      session = null;
    }
    this.cleanUrl();
    if (!session) {
      const notice = authError ? (this.params.get("error") === "access_denied" ? "cancelled" : "failed") : null;
      return this.renderSignedOut(notice);
    }
    this.session = session;
    this.provider = this.sessionProvider(session);
    if (!this.provider) return this.renderError(new ConsentError("identity_required"));
    return this.afterSignIn();
  }

  /** Signed in with an accepted provider: load this page's main view. @returns {Promise<void>|void} */
  afterSignIn() {
    if (this.mode === "consent") return this.loadConsent();
    return this.loadGrants();
  }

  // ---------- chrome ----------

  applyChrome() {
    const { doc, s } = this;
    doc.documentElement.lang = this.locale;
    doc.title = `${this.mode === "consent" ? s.titleConsent : s.titleGrants} · ${PRODUCT_NAME}`;
    const disclaimer = doc.querySelector("[data-gg-disclaimer]");
    if (disclaimer) disclaimer.textContent = s.disclaimer;
    const skip = doc.querySelector(".skip-link");
    if (skip) skip.textContent = s.skip;
    const home = doc.querySelector("[data-gg-home]");
    if (home) {
      home.setAttribute("href", this.links().home);
      home.setAttribute("aria-label", s.home);
    }
    const lang = doc.querySelector("[data-gg-lang]");
    if (lang) {
      const q = new URLSearchParams();
      if (this.hasRequestParam) q.set("request", this.requestId);
      q.set("lang", s.langOtherCode);
      lang.setAttribute("href", `?${q.toString()}`);
      lang.setAttribute("hreflang", s.langOtherCode);
      lang.setAttribute("lang", s.langOtherCode);
      lang.textContent = s.langOther;
    }
    this.initTheme();
    const banner = /** @type {HTMLElement|null} */ (doc.querySelector("[data-gg-demo-banner]"));
    if (banner && this.config.mode !== "live") {
      banner.replaceChildren(
        this.h("p", null, this.h("span", { class: "demo-banner__dot", "aria-hidden": "true" }), this.h("strong", { text: s.demoBanner }), " ", this.h("span", { text: s.demoBannerText })),
      );
      banner.hidden = false;
    }
  }

  initTheme() {
    const btn = this.doc.querySelector("[data-gg-theme]");
    if (!btn) return;
    const root = this.doc.documentElement;
    const read = () => {
      try {
        const v = this.win.localStorage.getItem("gg-theme");
        return v === "light" || v === "dark" ? v : "system";
      } catch {
        return "system";
      }
    };
    const apply = (pref) => {
      if (pref === "system") root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", pref);
      btn.setAttribute("data-pref", pref);
      btn.setAttribute("aria-label", pref === "light" ? this.s.themeLight : pref === "dark" ? this.s.themeDark : this.s.themeSystem);
    };
    apply(read());
    btn.addEventListener("click", () => {
      const cur = btn.getAttribute("data-pref");
      const next = cur === "system" ? "light" : cur === "light" ? "dark" : "system";
      try {
        if (next === "system") this.win.localStorage.removeItem("gg-theme");
        else this.win.localStorage.setItem("gg-theme", next);
      } catch {
        /* storage blocked: still applies for this page */
      }
      apply(next);
    });
  }

  isFramed() {
    try {
      return this.win.top !== this.win.self;
    } catch {
      return true;
    }
  }

  /** Removes the PKCE `code` / provider `error*` params from the address bar, keeps request + lang. */
  cleanUrl() {
    const dirty = ["code", "error", "error_code", "error_description", "state"].some((k) => this.params.has(k));
    if (!dirty) return;
    try {
      const loc = this.win.location;
      const q = new URLSearchParams();
      if (this.hasRequestParam) q.set("request", this.requestId);
      q.set("lang", this.locale);
      this.win.history.replaceState(this.win.history.state, "", `${loc.pathname}?${q.toString()}`);
    } catch {
      /* ignore */
    }
  }

  announce(text) {
    if (!this.status) return;
    this.status.textContent = "";
    // Next tick so screen readers notice a repeated message.
    this.win.setTimeout(() => {
      if (this.status) this.status.textContent = text;
    }, 30);
  }

  /** @param {...HTMLElement} nodes */
  show(...nodes) {
    this.root.setAttribute("aria-busy", "false");
    this.root.replaceChildren(...nodes);
  }

  focusTitle() {
    const title = /** @type {HTMLElement|null} */ (this.root.querySelector("[data-gg-focus]"));
    if (title) {
      title.setAttribute("tabindex", "-1");
      title.focus({ preventScroll: false });
    }
  }

  renderLoading() {
    const { h } = this;
    this.root.setAttribute("aria-busy", "true");
    this.root.replaceChildren(
      h("div", { class: "oa-card oa-card--loading" }, h("span", { class: "visually-hidden", text: this.s.loading }), h("span", { class: "skeleton skeleton--title" }), h("span", { class: "skeleton" }), h("span", { class: "skeleton skeleton--short" })),
    );
  }

  // ---------- Supabase ----------

  async getClient() {
    if (this.supabase) return this.supabase;
    const storage = safeStorage(this.win);
    const opts = { supabaseUrl: this.config.supabaseUrl, supabaseAnonKey: this.config.supabaseAnonKey, storage };
    if (this.createClientDep) {
      this.supabase = await this.createClientDep(opts);
    } else {
      const mod = await import(/* @vite-ignore */ SUPABASE_ESM_URL);
      this.supabase = mod.createClient(opts.supabaseUrl, opts.supabaseAnonKey, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true,
          storageKey: AUTH_STORAGE_KEY,
          storage,
        },
        global: { headers: { "x-client-info": "gengen-oauth-consent" } },
      });
    }
    return this.supabase;
  }

  links() {
    return this.config.links?.[this.locale] ?? DEFAULT_LINKS[this.locale];
  }

  /** "github" | "google" when the session has an accepted identity, else null (session provider first). */
  sessionProvider(session) {
    const user = session?.user;
    if (!user) return null;
    const main = user.app_metadata?.provider;
    if (SIGN_IN_PROVIDERS.includes(main)) return main;
    const providers = Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers : [];
    const ids = Array.isArray(user.identities) ? user.identities.map((i) => i?.provider) : [];
    return SIGN_IN_PROVIDERS.find((p) => providers.includes(p) || ids.includes(p)) ?? null;
  }

  /** What to show as the connected account for the current session (GitHub @login or Google e-mail). */
  sessionAccount() {
    const user = this.session?.user;
    const meta = /** @type {any} */ (user?.user_metadata ?? {});
    if (this.provider === "google") return displayName(user?.email ?? meta.email, "");
    const login = displayName(meta.user_name ?? meta.preferred_username, "");
    return login ? `@${login}` : "";
  }

  /** @param {"github"|"google"} provider @param {HTMLButtonElement|null} button */
  async signIn(provider, button) {
    if (this.busy) return;
    this.busy = true;
    const all = /** @type {HTMLButtonElement[]} */ (Array.from(this.root.querySelectorAll("[data-gg-signin]")));
    for (const b of all) b.disabled = true;
    if (button) button.setAttribute("aria-busy", "true");
    try {
      const client = await this.getClient();
      const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: this.selfUrl() } });
      if (error) throw error;
      // supabase-js navigates to the provider. Keep the buttons busy until the page leaves.
    } catch {
      this.busy = false;
      for (const b of all) b.disabled = false;
      button?.removeAttribute("aria-busy");
      this.renderSignedOut("failed");
    }
  }

  /** The two sign-in buttons (GitHub, Google). */
  signInButtons() {
    const { h, s } = this;
    const make = (provider) => {
      const b = /** @type {HTMLButtonElement} */ (
        h(
          "button",
          { class: `btn ${provider === "github" ? "btn--primary" : "btn--secondary"} btn--block`, type: "button", "data-gg-signin": provider },
          svgIcon(this.doc, GLYPHS[provider]),
          provider === "github" ? s.continueGithub : s.continueGoogle,
        )
      );
      b.addEventListener("click", () => this.signIn(provider, b));
      return b;
    };
    return h("div", { class: "oa-signin" }, make("github"), make("google"));
  }

  async signOutLocal() {
    try {
      const client = await this.getClient();
      await client.auth.signOut({ scope: "local" });
    } catch {
      /* local sign-out never blocks the UI */
    }
    this.session = null;
    this.provider = null;
  }

  // ---------- API ----------

  /** @param {"GET"|"POST"|"DELETE"} method @param {string} path @param {unknown} [body] */
  async api(method, path, body, isRetry = false) {
    const nav = this.win.navigator;
    if (nav && nav.onLine === false) throw new ConsentError("offline");
    const token = this.session?.access_token;
    if (!token) throw new ConsentError("session_invalid", { status: 401 });
    /** @type {Record<string,string>} */
    const headers = { Accept: "application/json", apikey: this.config.supabaseAnonKey, Authorization: `Bearer ${token}` };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const controller = new AbortController();
    let timedOut = false;
    const timer = this.win.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);
    let res;
    try {
      res = await this.fetch(`${this.config.issuer}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: controller.signal,
        credentials: "omit",
        cache: "no-store",
      });
    } catch {
      throw new ConsentError(timedOut ? "timeout" : nav && nav.onLine === false ? "offline" : "network");
    } finally {
      this.win.clearTimeout(timer);
    }
    let parsed = null;
    try {
      const text = await res.text();
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = null;
    }
    if (!res.ok) {
      const err = parsed && typeof parsed === "object" && parsed.error && typeof parsed.error === "object" ? parsed.error : {};
      const code = codeFor(res.status, err.code);
      if (code === "session_invalid" && !isRetry) {
        const fresh = await this.refresh();
        if (fresh) return this.api(method, path, body, true);
      }
      throw new ConsentError(code, {
        status: res.status,
        retryAfter: retryAfterOf(res),
        message: typeof err.message === "string" ? err.message : "",
        messageEn: typeof err.messageEn === "string" ? err.messageEn : "",
      });
    }
    if (parsed && typeof parsed === "object" && parsed.ok === true && "data" in parsed) return parsed.data;
    return parsed;
  }

  async refresh() {
    try {
      const client = await this.getClient();
      const { data, error } = await client.auth.refreshSession();
      if (error || !data?.session) return false;
      this.session = data.session;
      return true;
    } catch {
      return false;
    }
  }

  // ---------- Views: signed out / framed / errors ----------

  renderFramed() {
    const { h, s } = this;
    const card = h(
      "section",
      { class: "oa-card oa-state oa-state--error" },
      h("span", { class: "oa-state__icon" }, svgIcon(this.doc, ICONS.shield)),
      h("h1", { class: "oa-title", text: s.framedTitle, "data-gg-focus": true }),
      h("p", { class: "oa-text", text: s.framedText }),
      h("div", { class: "oa-actions" }, h("a", { class: "btn btn--primary", href: this.win.location.href, target: "_blank", rel: "noopener", text: s.framedLink })),
    );
    this.show(card);
  }

  /** @param {"cancelled"|"failed"|"switched"|null} [notice] */
  renderSignedOut(notice = null) {
    const { h, s } = this;
    const consent = this.mode === "consent";
    this.busy = false;
    let noticeNode = null;
    if (notice === "cancelled" || notice === "failed") {
      noticeNode = h("div", { class: "oa-notice oa-notice--warn", role: "alert" }, h("strong", { text: notice === "cancelled" ? s.signInCancelled : s.signInFailed }));
    } else if (notice === "switched") {
      noticeNode = this.switchNotice();
    }
    const card = h(
      "section",
      { class: "oa-card", "aria-labelledby": "oa-title" },
      h("p", { class: "oa-eyebrow", text: s.eyebrow }),
      h("h1", { class: "oa-title", id: "oa-title", text: consent ? s.signedOutTitle : s.titleGrants, "data-gg-focus": true }),
      h("p", { class: "oa-lead", text: consent ? s.signedOutText : s.grantsSignedOutText }),
      noticeNode,
      this.signInButtons(),
      consent ? h("p", { class: "oa-small", text: s.signedOutNote }) : null,
    );
    this.show(card);
    if (notice) this.focusTitle();
  }

  switchNotice() {
    const { h, s } = this;
    const info = PROVIDER_INFO[this.lastProvider ?? "github"] ?? PROVIDER_INFO.github;
    const vars = { provider: info.label, host: info.logoutHost };
    return h(
      "div",
      { class: "oa-notice", role: "status" },
      h("strong", { text: s.switchNoticeTitle }),
      h("span", { text: fill(s.switchNoticeText, vars) }),
      h(
        "ol",
        null,
        h("li", null, h("a", { href: info.logoutUrl, target: "_blank", rel: "noopener noreferrer", text: fill(s.switchStep1, vars), "data-gg-logout": this.lastProvider ?? "github" })),
        h("li", { text: fill(s.switchStep2, vars) }),
      ),
    );
  }

  async switchAccount() {
    this.lastProvider = this.provider ?? "github";
    await this.signOutLocal();
    this.renderSignedOut("switched");
  }

  /**
   * Full-card error. Final codes: no retry. Sign-in codes: GitHub + Google buttons.
   * @param {ConsentError} err @param {(() => void)|null} [retry]
   */
  renderError(err, retry = null) {
    const { h, s } = this;
    const msg = s.errors[err.code] ?? s.errors.unknown;
    const serverText = this.locale === "en" ? err.serverEn : err.serverFr;
    const text = msg === s.errors.unknown && serverText ? serverText : msg.text;
    const actions = h("div", { class: "oa-actions" });
    let signin = null;
    if (SIGNIN_CODES.has(err.code)) {
      // Wrong kind of account: drop it locally so the next sign-in starts clean.
      if (err.code === "identity_required") void this.signOutLocal();
      this.busy = false;
      signin = this.signInButtons();
    } else if (err.code === "request_bound_to_other_user") {
      const b = h("button", { class: "btn btn--secondary", type: "button", text: s.notYou.split("?").pop()?.trim() || s.notYou });
      b.addEventListener("click", () => this.switchAccount());
      actions.append(b);
    } else if (!FINAL_CODES.has(err.code) && retry) {
      actions.append(this.retryButton(err, retry));
    }
    const card = h(
      "section",
      { class: "oa-card oa-state oa-state--error", role: "alert" },
      h("span", { class: "oa-state__icon" }, svgIcon(this.doc, ICONS.alert)),
      h("h1", { class: "oa-title", text: msg.title, "data-gg-focus": true }),
      h("p", { class: "oa-text", text }),
      actions.childElementCount ? actions : null,
      signin,
    );
    this.show(card);
    this.focusTitle();
  }

  /** Retry button; waits Retry-After seconds when rate limited. */
  retryButton(err, retry) {
    const { h, s } = this;
    const b = /** @type {HTMLButtonElement} */ (h("button", { class: "btn btn--secondary", type: "button", text: s.retry }));
    b.addEventListener("click", () => {
      if (b.disabled) return;
      b.disabled = true;
      retry();
    });
    const wait = err.code === "rate_limited" ? Math.min(err.retryAfter ?? 5, 60) : 0;
    if (wait > 0) {
      let left = wait;
      b.disabled = true;
      b.textContent = fill(s.retryIn, { s: left });
      const tick = this.win.setInterval(() => {
        left -= 1;
        if (left <= 0) {
          this.win.clearInterval(tick);
          b.disabled = false;
          b.textContent = s.retry;
        } else b.textContent = fill(s.retryIn, { s: left });
      }, 1000);
    }
    return b;
  }

  // ---------- Consent ----------

  async loadConsent() {
    if (!this.requestId || !/^[A-Za-z0-9_-]{1,200}$/.test(this.requestId)) {
      return this.renderError(new ConsentError("missing_request"));
    }
    this.renderLoading();
    try {
      const details = await this.api("GET", `/consent/${encodeURIComponent(this.requestId)}`);
      if (!details || typeof details !== "object" || !details.client) throw new ConsentError("invalid_response");
      if (details.expiresAt && Date.parse(details.expiresAt) < this.now()) throw new ConsentError("request_expired");
      this.renderConsent(details, false);
    } catch (e) {
      const err = e instanceof ConsentError ? e : new ConsentError("unknown");
      this.renderError(err, () => this.loadConsent());
    }
  }

  startDemo() {
    if (this.mode === "consent") {
      this.renderConsent(
        {
          requestId: "demo",
          client: { clientId: "demo", name: this.s.demoSampleName, known: "claude", redirectHost: "claude.ai", verified: true },
          scopes: [
            { id: "proofs:read", fr: "", en: "" },
            { id: "evidence:submit", fr: "", en: "" },
          ],
          person: { userId: "demo", provider: "github", githubLogin: "example-dev", displayAccount: "@example-dev", name: "Example Dev", avatarUrl: null },
          alreadyGranted: false,
          expiresAt: new Date(this.now() + 600000).toISOString(),
        },
        true,
      );
    } else {
      const day = 86400000;
      this.renderGrants(
        [
          { grantId: "demo-1", clientId: "demo-1", clientName: this.s.demoSampleName, known: "claude", scopes: ["proofs:read"], createdAt: new Date(this.now() - 12 * day).toISOString(), lastUsedAt: new Date(this.now() - day).toISOString() },
          { grantId: "demo-2", clientId: "demo-2", clientName: "Cursor", known: "cursor", scopes: ["proofs:read", "evidence:submit", "profile:publish"], createdAt: new Date(this.now() - 40 * day).toISOString(), lastUsedAt: null },
        ],
        true,
        { provider: "github", displayAccount: "@example-dev", avatarUrl: null },
      );
    }
  }

  tile(known, name, small = false) {
    const k = isKnown(known) ? known : "other";
    const t = this.h("span", { class: `oa-tile${small ? " oa-tile--sm" : ""}`, "data-known": k, "aria-hidden": "true" });
    if (k !== "other" && GLYPHS[k]) t.append(svgIcon(this.doc, GLYPHS[k]));
    else t.textContent = (displayName(name).match(/[\p{L}\p{N}]/u)?.[0] ?? "?").toUpperCase();
    return t;
  }

  scopeText(scope) {
    const rawId = typeof scope === "string" ? scope : scope?.id;
    const id = typeof rawId === "string" ? rawId : "";
    // Own keys only: an id such as "constructor" or "__proto__" must not hit Object.prototype.
    if (id && Object.prototype.hasOwnProperty.call(this.s.scopes, id)) return this.s.scopes[id];
    // Unknown scope: server-provided text for this language (as plain text), else the id itself.
    const fallback = displayName(id, "?");
    const server = scope && typeof scope === "object" ? displayName(this.locale === "en" ? scope.en : scope.fr, fallback) : fallback;
    return { title: server, text: "" };
  }

  /** Connected account text: contract `displayAccount` (@login or e-mail), else `@githubLogin`. */
  personAccount(person) {
    const shown = displayName(person?.displayAccount, "");
    if (shown) return shown;
    const login = displayName(person?.githubLogin, "");
    return login ? `@${login}` : "";
  }

  /** @returns {"github"|"google"} */
  personProvider(person) {
    const p = person?.provider;
    return SIGN_IN_PROVIDERS.includes(p) ? p : (this.provider ?? "github");
  }

  avatar(person) {
    const { h } = this;
    const login = this.personAccount(person).replace(/^@/, "") || "?";
    const box = h("span", { class: "oa-avatar", "aria-hidden": "true" });
    const src = typeof person?.avatarUrl === "string" && /^https:\/\//.test(person.avatarUrl) ? person.avatarUrl : null;
    if (src) {
      const img = h("img", { src, alt: "", width: "40", height: "40", referrerpolicy: "no-referrer", decoding: "async" });
      img.addEventListener("error", () => {
        img.remove();
        box.textContent = login.slice(0, 1).toUpperCase();
      });
      box.append(img);
    } else box.textContent = login.slice(0, 1).toUpperCase();
    return box;
  }

  /** @param {any} d ConsentDetails @param {boolean} demo */
  renderConsent(d, demo) {
    const { h, s } = this;
    const known = isKnown(d.client?.known) ? d.client.known : "other";
    const label = KNOWN_LABELS[known];
    // Heading: server displayName (e.g. "Codex (OpenAI)") when given, else the registered client name.
    const name = clientDisplayName(d.client?.displayName, "") || clientDisplayName(d.client?.name, label || "?");
    const host = displayName(d.client?.redirectHost, "?");
    /** @type {"verified"|"local_app"|"unverified"} */
    const trustLevel = ["verified", "local_app", "unverified"].includes(d.client?.trust)
      ? d.client.trust
      : d.client?.verified === true
        ? "verified"
        : "unverified";
    const account = this.personAccount(d.person) || "—";
    const providerLabel = PROVIDER_INFO[this.personProvider(d.person)].label;
    if (!this.provider) this.provider = this.personProvider(d.person);

    const meta = h("div", null);
    meta.append(h("h1", { class: "oa-title", id: "oa-title", "data-gg-focus": true }, h("span", { class: "oa-client-name", title: name, text: name })));
    // Reads as the continuation of the heading ("Codex (OpenAI) is asking…"): lower case, said once.
    meta.append(h("p", { class: "oa-text", "data-gg-asks": true, text: s.asks }));
    if (trustLevel === "verified" && label) {
      meta.append(h("span", { class: "oa-badge oa-badge--ok" }, svgIcon(this.doc, ICONS.check), fill(s.recognized, { label })));
    }

    let trust;
    if (trustLevel === "verified") {
      trust = h("p", { class: "oa-small", text: fill(s.returnsTo, { host }) });
    } else if (trustLevel === "local_app") {
      trust = h(
        "div",
        { class: "oa-notice", "data-gg-local-app": true },
        h("strong", { text: s.localApp }),
        h("span", { text: fill(s.returnsTo, { host }) }),
      );
    } else {
      trust = h(
        "div",
        { class: "oa-notice oa-notice--warn", "data-gg-unverified": true },
        h("strong", { text: s.unverifiedTitle }),
        h("span", { text: label ? fill(s.impersonationText, { label, host }) : fill(s.unverifiedText, { host }) }),
      );
    }

    const switchBtn = h("button", { class: "oa-textbtn oa-textbtn--inline", type: "button", text: s.notYou, "data-gg-switch": true, disabled: demo });
    switchBtn.addEventListener("click", () => this.switchAccount());
    const accountRow = h(
      "div",
      { class: "oa-account", "data-gg-provider": this.personProvider(d.person) },
      this.avatar(d.person),
      h(
        "div",
        { class: "oa-account__who" },
        h("span", { class: "oa-account__label", text: fill(s.accountLabel, { provider: providerLabel }) }),
        h("span", { class: "oa-account__login", title: account, text: account }),
        switchBtn,
      ),
    );

    const scopes = Array.isArray(d.scopes) && d.scopes.length ? d.scopes : [{ id: "proofs:read" }];
    const scopeList = h(
      "ul",
      { class: "oa-scopes", "aria-labelledby": "oa-scopes-title" },
      scopes.map((sc) => {
        const t = this.scopeText(sc);
        return h("li", null, svgIcon(this.doc, ICONS.check), h("div", null, h("strong", { text: t.title }), t.text ? h("span", { text: t.text }) : null));
      }),
    );

    const deny = /** @type {HTMLButtonElement} */ (h("button", { class: "btn btn--secondary", type: "button", text: s.deny, "data-gg-deny": true }));
    const approve = /** @type {HTMLButtonElement} */ (h("button", { class: "btn btn--primary", type: "button", text: s.approve, "data-gg-approve": true }));
    const errorSlot = h("div", { "data-gg-error": true, "aria-live": "assertive" });
    if (demo) {
      for (const b of [deny, approve]) {
        b.disabled = true;
        b.setAttribute("aria-describedby", "oa-demo-note");
      }
    } else {
      approve.addEventListener("click", () => this.decide("approve", { approve, deny, errorSlot, name }));
      deny.addEventListener("click", () => this.decide("deny", { approve, deny, errorSlot, name }));
    }

    const grantsLink = h("a", { href: `?lang=${this.locale}`, text: s.revokeLaterLink });
    const card = h(
      "section",
      { class: "oa-card", "aria-labelledby": "oa-title" },
      h("div", { class: "oa-head" }, this.tile(known, name), meta),
      trust,
      accountRow,
      h("hr", { class: "oa-divider" }),
      h("h2", { class: "oa-subtitle", id: "oa-scopes-title", text: s.willAllow }),
      scopeList,
      d.alreadyGranted ? h("div", { class: "oa-notice oa-notice--ok" }, h("span", { text: s.alreadyGranted })) : null,
      errorSlot,
      h("div", { class: "oa-actions oa-actions--split" }, deny, approve),
      demo ? h("p", { class: "oa-small", id: "oa-demo-note", text: s.demoDisabled }) : null,
      h("p", { class: "oa-small" }, `${s.revokeLater} `, grantsLink, "."),
    );
    this.show(card);
    this.consentName = name;
  }

  /** @param {"approve"|"deny"} decision */
  async decide(decision, ui) {
    if (this.busy) return;
    this.busy = true;
    const { s } = this;
    const clicked = decision === "approve" ? ui.approve : ui.deny;
    ui.approve.disabled = true;
    ui.deny.disabled = true;
    clicked.setAttribute("aria-busy", "true");
    ui.errorSlot.replaceChildren();
    this.announce(decision === "approve" ? s.approving : s.denying);
    try {
      const res = await this.api("POST", `/consent/${encodeURIComponent(this.requestId)}`, { decision });
      const target = safeRedirect(res?.redirectTo);
      if (!target) throw new ConsentError("invalid_response");
      this.renderDone(decision, ui.name, target);
      this.navigate(target);
    } catch (e) {
      const err = e instanceof ConsentError ? e : new ConsentError("unknown");
      this.busy = false;
      clicked.removeAttribute("aria-busy");
      if (FINAL_CODES.has(err.code) || SIGNIN_CODES.has(err.code) || err.code === "request_bound_to_other_user") {
        this.renderError(err);
        return;
      }
      const msg = s.errors[err.code] ?? s.errors.unknown;
      const retry = this.retryButton(err, () => {
        ui.errorSlot.replaceChildren();
        this.decide(decision, ui);
      });
      ui.errorSlot.replaceChildren(this.h("div", { class: "oa-inline-error", role: "alert" }, this.h("strong", { text: msg.title }), this.h("span", { text: msg.text }), this.h("div", null, retry)));
      ui.approve.disabled = false;
      ui.deny.disabled = false;
      if (err.code === "rate_limited") {
        ui.approve.disabled = true;
        ui.deny.disabled = true;
      }
      retry.focus();
    }
  }

  renderDone(decision, name, target) {
    const { h, s } = this;
    const ok = decision === "approve";
    const card = h(
      "section",
      { class: `oa-card oa-state${ok ? " oa-state--ok" : ""}`, "data-gg-done": decision },
      h("span", { class: "oa-state__icon" }, svgIcon(this.doc, ok ? ICONS.check : ICONS.x)),
      h("h1", { class: "oa-title", text: ok ? s.approvedTitle : s.deniedTitle, "data-gg-focus": true }),
      h("p", { class: "oa-text", text: fill(ok ? s.approvedText : s.deniedText, { name }) }),
      h("p", { class: "oa-small" }, `${s.nothingHappens} `, h("a", { href: target, text: s.continueToApp, "data-gg-continue": true })),
    );
    this.show(card);
    this.focusTitle();
    this.announce(ok ? s.approvedTitle : s.deniedTitle);
  }

  // ---------- Grants ----------

  async loadGrants() {
    this.renderLoading();
    try {
      const data = await this.api("GET", "/grants");
      const list = Array.isArray(data) ? data : Array.isArray(data?.grants) ? data.grants : null;
      if (!list) throw new ConsentError("invalid_response");
      const meta = /** @type {any} */ (this.session?.user?.user_metadata ?? {});
      this.renderGrants(list, false, { provider: this.provider ?? "github", displayAccount: this.sessionAccount(), avatarUrl: meta.avatar_url ?? meta.picture ?? null });
    } catch (e) {
      const err = e instanceof ConsentError ? e : new ConsentError("unknown");
      this.renderError(err, () => this.loadGrants());
    }
  }

  fmtDate(iso) {
    const t = Date.parse(iso);
    if (!Number.isFinite(t)) return "—";
    try {
      return new Intl.DateTimeFormat(this.locale === "en" ? "en-GB" : "fr-FR", { dateStyle: "medium" }).format(new Date(t));
    } catch {
      return new Date(t).toISOString().slice(0, 10);
    }
  }

  renderGrants(grants, demo, person) {
    const { h, s } = this;
    this.root.closest(".oa-shell")?.classList.add("oa-shell--wide");
    this.root.classList.add("oa-shell--wide");
    const count = h("p", { class: "oa-small", "data-gg-count": true });
    const list = h("ul", { class: "oa-list", "aria-labelledby": "oa-title" });
    const body = h("div", { "data-gg-grants": true });
    const updateCount = () => {
      const n = list.childElementCount;
      count.textContent = fill(n === 1 ? s.grantsCount : s.grantsCountMany, { n });
      if (n === 0) {
        body.replaceChildren(this.emptyState());
        count.hidden = true;
      }
    };
    for (const g of grants) list.append(this.grantItem(g, demo, list, updateCount));

    const signOut = h("button", { class: "oa-textbtn oa-textbtn--inline", type: "button", text: s.signOut, disabled: demo });
    signOut.addEventListener("click", async () => {
      await this.signOutLocal();
      this.renderSignedOut(null);
    });
    const shown = this.personAccount(person);
    const providerLabel = PROVIDER_INFO[this.personProvider(person)].label;
    const account = h(
      "div",
      { class: "oa-account", "data-gg-provider": this.personProvider(person) },
      this.avatar(person),
      h(
        "div",
        { class: "oa-account__who" },
        h("span", { class: "oa-account__label", text: fill(s.signedInWith, { provider: providerLabel }) }),
        shown ? h("span", { class: "oa-account__login", title: shown, text: shown }) : null,
        signOut,
      ),
    );

    body.append(list);
    const card = h(
      "section",
      { class: "oa-card", "aria-labelledby": "oa-title" },
      h("p", { class: "oa-eyebrow", text: s.eyebrow }),
      h("h1", { class: "oa-title", id: "oa-title", text: s.titleGrants, tabindex: "-1", "data-gg-focus": true }),
      h("p", { class: "oa-lead", text: s.grantsLead }),
      account,
      count,
      body,
      h(
        "div",
        { class: "oa-notice oa-private-repos" },
        h("span", { text: s.privateReposHint }),
        h("a", { href: `github/?lang=${this.locale}`, "data-gg-private-repos": true }, s.privateRepos, h("span", { "aria-hidden": "true", text: " →" })),
      ),
      demo ? h("p", { class: "oa-small", id: "oa-demo-note", text: s.demoDisabled }) : null,
    );
    this.show(card);
    updateCount();
  }

  emptyState() {
    const { h, s } = this;
    return h(
      "div",
      { class: "oa-state", style: "display:grid;gap:12px", "data-gg-empty": true },
      h("span", { class: "oa-state__icon" }, svgIcon(this.doc, ICONS.inbox)),
      h("h2", { class: "oa-subtitle", text: s.emptyTitle, tabindex: "-1", "data-gg-empty-title": true }),
      h("p", { class: "oa-text", text: s.emptyText }),
      h("div", { class: "oa-actions" }, h("a", { class: "btn btn--secondary", href: this.links().connector, text: s.emptyLink })),
    );
  }

  grantItem(g, demo, list, updateCount) {
    const { h, s } = this;
    const known = isKnown(g?.known) ? g.known : "other";
    const name = clientDisplayName(g?.clientName, KNOWN_LABELS[known] || "?");
    const scopes = (Array.isArray(g?.scopes) ? g.scopes : []).map((sc) => this.scopeText(sc).title).join(" · ");
    const used = g?.lastUsedAt ? fill(s.lastUsed, { date: this.fmtDate(g.lastUsedAt) }) : s.neverUsed;
    const btn = /** @type {HTMLButtonElement} */ (h("button", { class: "btn btn--secondary btn--sm", type: "button", text: s.revoke, "aria-label": fill(s.revokeAria, { name }), "data-gg-revoke": String(g?.grantId ?? ""), disabled: demo }));
    const li = h(
      "li",
      { class: "oa-grant", "data-grant": String(g?.grantId ?? "") },
      this.tile(known, name, true),
      h(
        "div",
        { class: "oa-grant__body" },
        h("span", { class: "oa-grant__name oa-trunc", title: name, text: name }),
        scopes ? h("span", { class: "oa-small", text: scopes }) : null,
        h("span", { class: "oa-small", text: fill(s.connectedSince, { date: this.fmtDate(g?.createdAt) }) }),
        h("span", { class: "oa-small", text: used }),
      ),
      h("div", { class: "oa-grant__actions" }, btn),
    );
    if (!demo) btn.addEventListener("click", () => this.revoke(g, name, li, btn, list, updateCount));
    return li;
  }

  async revoke(g, name, li, btn, list, updateCount) {
    if (btn.getAttribute("aria-busy") === "true") return;
    const ok = await this.confirm(fill(this.s.revokeConfirmTitle, { name }), this.s.revokeConfirmText, this.s.revoke);
    if (!ok) {
      btn.focus();
      return;
    }
    btn.disabled = true;
    btn.setAttribute("aria-busy", "true");
    li.querySelector("[data-gg-error]")?.remove();
    try {
      await this.api("DELETE", `/grants/${encodeURIComponent(String(g.grantId))}`);
    } catch (e) {
      const err = e instanceof ConsentError ? e : new ConsentError("unknown");
      if (err.code !== "grant_not_found" && err.status !== 404) {
        btn.disabled = false;
        btn.removeAttribute("aria-busy");
        if (SIGNIN_CODES.has(err.code)) return this.renderError(err);
        const msg = this.s.errors[err.code] ?? this.s.errors.unknown;
        li.append(this.h("p", { class: "oa-inline-error", role: "alert", "data-gg-error": true, style: "grid-column:1/-1" }, this.h("strong", { text: msg.title }), this.h("span", { text: msg.text })));
        btn.focus();
        return;
      }
    }
    // Focus: next item's button, else previous, else heading / empty state.
    const next = li.nextElementSibling ?? li.previousElementSibling;
    li.remove();
    this.announce(fill(this.s.revoked, { name }));
    updateCount();
    const target = /** @type {HTMLElement|null} */ (next?.querySelector("[data-gg-revoke]") ?? this.root.querySelector("[data-gg-empty-title]") ?? this.root.querySelector("#oa-title"));
    target?.focus();
  }

  /** Native <dialog> confirm (focus trapped by showModal, Escape = cancel). */
  confirm(title, text, confirmLabel) {
    const { h, s, doc } = this;
    return new Promise((resolve) => {
      const titleId = `oa-dlg-${Math.random().toString(36).slice(2, 8)}`;
      const dialog = /** @type {HTMLDialogElement} */ (h("dialog", { class: "oa-dialog", "aria-labelledby": titleId }));
      const cancel = h("button", { class: "btn btn--secondary", type: "button", text: s.cancel, "data-gg-cancel": true });
      const confirm = h("button", { class: "btn btn--danger", type: "button", text: confirmLabel, "data-gg-confirm": true });
      let done = false;
      const finish = (v) => {
        if (done) return;
        done = true;
        if (dialog.open && typeof dialog.close === "function") dialog.close();
        dialog.remove();
        resolve(v);
      };
      cancel.addEventListener("click", () => finish(false));
      confirm.addEventListener("click", () => finish(true));
      dialog.addEventListener("cancel", (ev) => {
        ev.preventDefault();
        finish(false);
      });
      dialog.addEventListener("click", (ev) => {
        if (ev.target === dialog) finish(false);
      });
      dialog.append(h("form", { method: "dialog", onsubmit: (ev) => ev.preventDefault() }, h("h2", { id: titleId, text: title }), h("p", { class: "oa-text", text }), h("div", { class: "oa-actions" }, cancel, confirm)));
      doc.body.append(dialog);
      if (typeof dialog.showModal === "function") {
        try {
          dialog.showModal();
        } catch {
          dialog.setAttribute("open", "");
        }
      } else dialog.setAttribute("open", "");
      cancel.focus();
    });
  }
}

export const __test__ = { STRINGS, codeFor, ConsentError };
