#!/usr/bin/env node
// gengen-scan 0.1.0 — GenGenAI.org local scanner, single-file bundle of packages/local-scanner.
// Read-only, allow-listed files only, emits pseudonymized counters. Run: node gengen-scan.mjs --help
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import readline from "node:readline";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
// ../../packages/local-scanner/dist/formatter.js
function fmtInt(n) {
	return n.toLocaleString("fr-FR");
}
function fmtTokens(n) {
	if (n >= 1e9) return `${(n / 1e9).toFixed(2)} Md`;
	if (n >= 1e6) return `${(n / 1e6).toFixed(2)} M`;
	if (n >= 1e3) return `${(n / 1e3).toFixed(1)} k`;
	return String(n);
}
function fmtBytes(bytes) {
	if (bytes >= 0x40000000) return `${(bytes / 0x40000000).toFixed(2)} Go`;
	if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} Mo`;
	if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
	return `${bytes} o`;
}
function fmtDateShort(iso) {
	if (!iso) return "—";
	return iso.slice(0, 10);
}
function progressBar(score, maxScore, width = 16) {
	const filled = Math.round(score / maxScore * width);
	return `${"█".repeat(Math.max(0, Math.min(width, filled)))}${"░".repeat(Math.max(0, width - filled))}`;
}
function formatReportTerminal(report) {
	const { summary, prototypeScore, sources, integrityCheck } = report;
	const lines = [];
	lines.push("╔══════════════════════════════════════════════════════════════════════╗");
	lines.push("║   GenGenAI.org — Scanner local anti-bullshit (100 % lecture seule)     ║");
	lines.push("╚══════════════════════════════════════════════════════════════════════╝");
	lines.push("");
	lines.push(`Sources détectées : ${summary.sourcesDetected.length > 0 ? summary.sourcesDetected.join(", ") : "aucune"}  |  Durée du scan : ${fmtInt(report.durationMs)} ms`);
	lines.push(`Période observée  : ${fmtDateShort(summary.dateRange.firstActivityAt)} → ${fmtDateShort(summary.dateRange.lastActivityAt)} (${fmtInt(summary.dateRange.activeDays)} jours actifs / ${fmtInt(summary.dateRange.seniorityDays)} j d'ancienneté)`);
	lines.push("");
	lines.push("── Synthèse combinée ──────────────────────────────────────────────────");
	lines.push(`  Tokens totaux    : ${fmtTokens(summary.tokens.totalTokens)} (${fmtInt(summary.tokens.totalTokens)})`);
	lines.push(`    • Entrée       : ${fmtTokens(summary.tokens.inputTokens)}  |  Cache lu : ${fmtTokens(summary.tokens.cachedInputTokens)} (${(summary.cacheReadRatio * 100).toFixed(1)} %)  |  Cache créé : ${fmtTokens(summary.tokens.cacheCreationInputTokens)}`);
	lines.push(`    • Sortie       : ${fmtTokens(summary.tokens.outputTokens)}  |  Raisonnement : ${fmtTokens(summary.tokens.reasoningOutputTokens)}`);
	const cloudNote = summary.cloudChatgptThreadsCount > 0 ? ` (hors ${fmtInt(summary.cloudChatgptThreadsCount)} thread(s) ChatGPT Cloud du catalogue)` : "";
	lines.push(`  Sessions         : ${fmtInt(summary.totalSessions)} total (${fmtInt(summary.mainSessions)} principales, ${fmtInt(summary.subagentSessions)} sous-agents)${cloudNote}`);
	lines.push(`  Outils & MCP     : ${fmtInt(summary.totalToolCalls)} appels (${summary.distinctStandardTools} outils standard, ${fmtInt(summary.mcpToolCalls)} appels MCP, ${summary.distinctMcpServers} serveur(s) MCP observé(s), ${summary.configuredMcpServers} configuré(s))`);
	lines.push(`  Modèles (${summary.distinctModelsCount})     : ${Object.entries(summary.modelsUsed).slice(0, 6).map(([m, c]) => `${m} (${fmtInt(c)})`).join(", ") || "aucun"}`);
	lines.push("");
	lines.push("── Détail par source ──────────────────────────────────────────────────");
	if (sources.codex.detected) {
		const c = sources.codex;
		lines.push(`  • OpenAI Codex   : ${fmtInt(c.catalogDb.catalogThreadsCount)} threads catalogue (${fmtInt(c.catalogDb.localCatalogThreadsCount)} locaux, ${fmtInt(c.catalogDb.cloudChatgptThreadsCount)} ChatGPT Cloud), ${fmtInt(c.stateDb.threadsCount)} threads locaux, ${fmtInt(c.sessions.filesScanned)} fichiers (${c.sessions.zstdFilesScanned} .zst, ${c.sessions.jsonlFilesScanned} .jsonl, ${fmtBytes(c.sessions.bytesScanned)})`);
		lines.push(`                     ${fmtTokens(c.sessions.tokens.totalTokens)} tokens sessions, ${fmtInt(c.historyDb.totalTurns)} tours (médiane ${c.historyDb.medianTurnDurationMs !== null ? `${(c.historyDb.medianTurnDurationMs / 1e3).toFixed(1)} s` : "—"}), ${c.config.mcpServersConfigured} MCP / ${c.config.pluginsConfigured} plugins`);
	} else lines.push("  • OpenAI Codex   : non détecté");
	if (sources.claudeCode.detected) {
		const cl = sources.claudeCode;
		const thinkingNote = cl.thinkingBlocksCount > 0 ? `, ${fmtInt(cl.thinkingBlocksCount)} bloc(s) thinking` : "";
		lines.push(`  • Claude Code    : ${fmtInt(cl.mainSessionsCount)} sessions principales, ${fmtInt(cl.subagentSessionsCount)} sous-agents (${fmtInt(cl.filesScanned)} fichiers, ${fmtBytes(cl.bytesScanned)}, mode ${cl.sampling.mode})`);
		lines.push(`                     ${fmtTokens(cl.tokens.totalTokens)} tokens${thinkingNote}, ${fmtInt(cl.totalToolCalls)} appels outils (${fmtInt(cl.mcpToolCalls)} MCP), setup local : ${cl.localSetup.skillsCount} skills, ${cl.localSetup.hooksCount} hooks, ${cl.localSetup.agentsCount} agents, ${cl.localSetup.commandsCount} commandes, ${cl.localSetup.pluginsCount} plugins`);
		if (cl.globalConfig.available) lines.push(`                     ${fmtInt(cl.globalConfig.numStartups)} démarrages, ${fmtInt(cl.globalConfig.distinctProjectsCount)} projet(s) distinct(s), +${fmtInt(cl.globalConfig.totalLinesAdded)}/-${fmtInt(cl.globalConfig.totalLinesRemoved)} lignes`);
	} else lines.push("  • Claude Code    : non détecté");
	if (sources.gitProjects.detected) {
		const gp = sources.gitProjects;
		const markersSummary = Object.entries(gp.aiMarkerBreakdown).slice(0, 6).map(([k, v]) => `${k} (${fmtInt(v)})`).join(", ") || "aucun";
		lines.push(`  • Projets Git    : ${fmtInt(gp.totalRepos)} dépôt(s) (GitHub ${fmtInt(gp.byHost.github)}, GitLab ${fmtInt(gp.byHost.gitlab)}, autre ${fmtInt(gp.byHost.other)}, local ${fmtInt(gp.byHost.localOnly)})`);
		lines.push(`                     config IA : ${fmtInt(gp.reposWithAiConfig)} | MCP : ${fmtInt(gp.reposWithMcpConfig)} | skills/agents : ${fmtInt(gp.reposWithSkillsOrAgents)} | CI : ${fmtInt(gp.reposWithCi)} | tests : ${fmtInt(gp.reposWithTests)}`);
		lines.push(`                     marqueurs IA : ${markersSummary}`);
	} else lines.push("  • Projets Git    : non détecté");
	lines.push("");
	const trustLabels = {
		high: "ÉLEVÉE",
		medium: "MOYENNE",
		low: "FAIBLE"
	};
	const statusIcons = {
		pass: "OK  ",
		warn: "AVIS",
		flag: "ALERTE"
	};
	lines.push(`── Cohérence & intégrité locale : confiance ${trustLabels[integrityCheck.trustLevel]} (${integrityCheck.flagsCount} alerte(s), ${integrityCheck.warningsCount} avis) ──`);
	for (const check of integrityCheck.checks) lines.push(`  [${statusIcons[check.status]}] ${check.id.padEnd(24, " ")} ${check.detail}`);
	lines.push(`  Note : ${integrityCheck.note}`);
	lines.push("");
	lines.push(`── Score prototype GenGenAI : ${prototypeScore.totalScore.toFixed(1)} / ${prototypeScore.maxScore}  [${prototypeScore.level}] ─────────────────`);
	for (const axis of prototypeScore.axes) {
		const labelPadded = axis.label.padEnd(28, " ");
		lines.push(`  ${labelPadded} ${progressBar(axis.score, axis.maxScore)}  ${axis.score.toFixed(1).padStart(4, " ")}/${axis.maxScore}`);
		lines.push(`    ${axis.explanation}`);
	}
	lines.push("");
	lines.push(`  Note : ${prototypeScore.disclaimer}`);
	lines.push(`  Vie privée : ${report.privacyGuarantee.description}`);
	return lines.join("\n");
}
// ../../packages/local-scanner/dist/anti-tamper.js
const FUTURE_TOLERANCE_MS = 864e5;
const INTEGRITY_HONEST_NOTE = "Contrôle de cohérence basé uniquement sur des fichiers locaux : détecte les anomalies grossières mais ne remplace pas une preuve serveur vérifiée (OAuth GitHub/GitLab ou épreuve pratique supervisée).";
function parseIsoMs(iso) {
	if (!iso || typeof iso !== "string") return null;
	const ms = Date.parse(iso);
	return Number.isFinite(ms) ? ms : null;
}
function checkTemporalSpread(summary) {
	const totalTokens = summary.tokens.totalTokens;
	const activeDays = summary.dateRange.activeDays;
	if (totalTokens === 0) return {
		id: "temporal_spread",
		status: "pass",
		detail: "Aucun volume de tokens horodaté à évaluer."
	};
	if (activeDays === 0 && totalTokens >= 1e6) return {
		id: "temporal_spread",
		status: "flag",
		detail: `${totalTokens.toLocaleString("fr-FR")} tokens déclarés sans aucun jour actif horodaté.`
	};
	if (activeDays <= 1 && totalTokens >= 5e7) return {
		id: "temporal_spread",
		status: "flag",
		detail: `${totalTokens.toLocaleString("fr-FR")} tokens concentrés sur 1 seul jour actif (profil fortement atypique ou artificiel).`
	};
	if (activeDays <= 1 && totalTokens >= 1e7) return {
		id: "temporal_spread",
		status: "warn",
		detail: `${totalTokens.toLocaleString("fr-FR")} tokens concentrés sur 1 seule journée active (à confirmer dans la durée).`
	};
	const denomDays = Math.max(1, activeDays);
	const avgTokensPerDay = Math.round(totalTokens / denomDays);
	if (activeDays > 1 && avgTokensPerDay >= 5e8) return {
		id: "temporal_spread",
		status: "flag",
		detail: `Moyenne anormalement élevée de ${avgTokensPerDay.toLocaleString("fr-FR")} tokens/jour sur ${activeDays} jours actifs.`
	};
	if (activeDays > 1 && avgTokensPerDay >= 25e7) return {
		id: "temporal_spread",
		status: "warn",
		detail: `Densité journalière très élevée (${avgTokensPerDay.toLocaleString("fr-FR")} tokens/jour sur ${activeDays} jours actifs).`
	};
	return {
		id: "temporal_spread",
		status: "pass",
		detail: `Répartition temporelle cohérente (${avgTokensPerDay.toLocaleString("fr-FR")} tokens/jour en moyenne sur ${denomDays} jour(s) actif(s)).`
	};
}
function checkFutureTimestamps(input) {
	const { sources, summary, nowMs } = input;
	const maxAllowedMs = nowMs + FUTURE_TOLERANCE_MS;
	const ranges = [
		summary.dateRange,
		sources.codex.dateRange,
		sources.codex.catalogDb.dateRange,
		sources.claudeCode.dateRange
	];
	const candidateIsoDates = [
		summary.dateRange.firstActivityAt,
		summary.dateRange.lastActivityAt,
		sources.codex.dateRange.firstActivityAt,
		sources.codex.dateRange.lastActivityAt,
		sources.codex.catalogDb.dateRange.firstActivityAt,
		sources.codex.catalogDb.dateRange.lastActivityAt,
		sources.claudeCode.dateRange.firstActivityAt,
		sources.claudeCode.dateRange.lastActivityAt,
		sources.claudeCode.history.firstActivityAt,
		sources.claudeCode.history.lastActivityAt,
		sources.claudeCode.globalConfig.firstTokenDate,
		sources.claudeCode.globalConfig.firstStartTime
	];
	let futureCount = 0;
	for (const iso of candidateIsoDates) {
		const ms = parseIsoMs(iso);
		if (ms !== null && ms > maxAllowedMs) futureCount += 1;
	}
	let invertedRangeCount = 0;
	for (const range of ranges) {
		const firstMs = parseIsoMs(range.firstActivityAt);
		const lastMs = parseIsoMs(range.lastActivityAt);
		if (firstMs !== null && lastMs !== null && firstMs > lastMs) invertedRangeCount += 1;
	}
	if (futureCount > 0) return {
		id: "future_timestamps",
		status: "flag",
		detail: `${futureCount} horodatage(s) dans le futur (> maintenant + 24 h) détecté(s).`
	};
	if (invertedRangeCount > 0) return {
		id: "future_timestamps",
		status: "flag",
		detail: "Incohérence chronologique détectée (première activité postérieure à la dernière activité)."
	};
	return {
		id: "future_timestamps",
		status: "pass",
		detail: "Aucun horodatage dans le futur (> +24 h) ni inversion chronologique détecté."
	};
}
function checkTokenRatios(summary) {
	const t = summary.tokens;
	if ([
		t.inputTokens,
		t.cachedInputTokens,
		t.cacheCreationInputTokens,
		t.outputTokens,
		t.reasoningOutputTokens,
		t.totalTokens
	].some((v) => !Number.isFinite(v) || v < 0)) return {
		id: "token_ratios",
		status: "flag",
		detail: "Compteurs de tokens négatifs ou invalides détectés."
	};
	if (t.totalTokens === 0) return {
		id: "token_ratios",
		status: "pass",
		detail: "Aucun token enregistré à contrôler."
	};
	if (summary.cacheReadRatio < 0 || summary.cacheReadRatio > 1) return {
		id: "token_ratios",
		status: "flag",
		detail: "Ratio de lecture de cache hors bornes réalistes [0, 1]."
	};
	if (t.outputTokens > 0 && t.reasoningOutputTokens > t.outputTokens) return {
		id: "token_ratios",
		status: "flag",
		detail: "Incohérence : les tokens de raisonnement dépassent les tokens de sortie."
	};
	const inputTotal = t.inputTokens + t.cachedInputTokens + t.cacheCreationInputTokens;
	if (t.totalTokens >= 1e6 && t.outputTokens === 0) {
		if (inputTotal > 0) return {
			id: "token_ratios",
			status: "flag",
			detail: `${t.totalTokens.toLocaleString("fr-FR")} tokens d'entrée déclarés avec 0 token de sortie.`
		};
		return {
			id: "token_ratios",
			status: "warn",
			detail: "Volume de tokens agrégé sans ventilation entrée/sortie détaillée."
		};
	}
	if (t.totalTokens >= 1e6 && inputTotal === 0 && t.outputTokens > 0) return {
		id: "token_ratios",
		status: "flag",
		detail: `${t.outputTokens.toLocaleString("fr-FR")} tokens de sortie déclarés sans aucun token d'entrée.`
	};
	const outputRatio = t.outputTokens / t.totalTokens;
	if (t.totalTokens >= 1e6 && outputRatio > .85) return {
		id: "token_ratios",
		status: "warn",
		detail: `Proportion de tokens de sortie inhabituellement élevée (${(outputRatio * 100).toFixed(1)} %).`
	};
	return {
		id: "token_ratios",
		status: "pass",
		detail: `Ratios entrée/sortie/cache réalistes (sortie ${(outputRatio * 100).toFixed(2)} %, cache lu ${(summary.cacheReadRatio * 100).toFixed(1)} %).`
	};
}
function checkToolsVsVolume(summary) {
	const totalTokens = summary.tokens.totalTokens;
	const totalToolCalls = summary.totalToolCalls;
	if (totalTokens === 0) return {
		id: "tools_vs_volume",
		status: "pass",
		detail: "Aucun volume de tokens à comparer aux appels d'outils."
	};
	if (totalTokens >= 5e6 && totalToolCalls === 0) return {
		id: "tools_vs_volume",
		status: "flag",
		detail: `${totalTokens.toLocaleString("fr-FR")} tokens déclarés avec 0 appel d'outil observé.`
	};
	if (totalTokens >= 5e7 && totalToolCalls < 10) return {
		id: "tools_vs_volume",
		status: "flag",
		detail: `Volume massif (${totalTokens.toLocaleString("fr-FR")} tokens) avec seulement ${totalToolCalls} appel(s) d'outils.`
	};
	if (totalTokens >= 1e6 && totalToolCalls === 0) return {
		id: "tools_vs_volume",
		status: "warn",
		detail: `${totalTokens.toLocaleString("fr-FR")} tokens observés sans appel d'outil enregistré.`
	};
	return {
		id: "tools_vs_volume",
		status: "pass",
		detail: `Volume cohérent avec ${totalToolCalls.toLocaleString("fr-FR")} appel(s) d'outils réels.`
	};
}
function checkCrossSourceConsistency(input) {
	const { codex, claudeCode, gitProjects } = input.sources;
	const aiSourcesCount = (codex.detected ? 1 : 0) + (claudeCode.detected ? 1 : 0);
	const hasGitRepos = gitProjects.detected && gitProjects.totalRepos > 0;
	const hasGitAiMarkers = gitProjects.reposWithAiConfig > 0;
	if (aiSourcesCount >= 1 && hasGitRepos && hasGitAiMarkers) return {
		id: "cross_source_consistency",
		status: "pass",
		detail: `${aiSourcesCount} source(s) IA locale(s) corroborée(s) par ${gitProjects.totalRepos} dépôt(s) Git locaux dont ${gitProjects.reposWithAiConfig} avec marqueurs IA.`
	};
	if (aiSourcesCount >= 2 && hasGitRepos) return {
		id: "cross_source_consistency",
		status: "pass",
		detail: `2 sources IA indépendantes et ${gitProjects.totalRepos} dépôt(s) Git locaux corroborent l'activité.`
	};
	if (aiSourcesCount >= 2) return {
		id: "cross_source_consistency",
		status: "pass",
		detail: "2 sources IA indépendantes (Codex et Claude Code) corroborent l'activité locale."
	};
	if (aiSourcesCount === 1 && hasGitRepos) return {
		id: "cross_source_consistency",
		status: "pass",
		detail: `1 source IA locale corroborée par ${gitProjects.totalRepos} dépôt(s) Git locaux.`
	};
	if (aiSourcesCount === 1) return {
		id: "cross_source_consistency",
		status: "warn",
		detail: "Une seule source IA locale détectée, sans corroboration par des dépôts Git locaux ni une seconde source IA."
	};
	if (hasGitRepos) return {
		id: "cross_source_consistency",
		status: "warn",
		detail: `${gitProjects.totalRepos} dépôt(s) Git locaux détectés mais aucune trace locale d'agent IA observée.`
	};
	return {
		id: "cross_source_consistency",
		status: "warn",
		detail: "Aucune source locale suffisante pour établir une corroboration croisée."
	};
}
function evaluateIntegrity(input) {
	const checks = [
		checkTemporalSpread(input.summary),
		checkFutureTimestamps(input),
		checkTokenRatios(input.summary),
		checkToolsVsVolume(input.summary),
		checkCrossSourceConsistency(input)
	];
	const flagsCount = checks.filter((c) => c.status === "flag").length;
	const warningsCount = checks.filter((c) => c.status === "warn").length;
	let trustLevel;
	if (flagsCount > 0) trustLevel = "low";
	else if (warningsCount === 0) trustLevel = "high";
	else trustLevel = "medium";
	return {
		trustLevel,
		note: INTEGRITY_HONEST_NOTE,
		checks,
		flagsCount,
		warningsCount
	};
}
// ../../packages/local-scanner/dist/privacy.js
const PRIVACY_GUARANTEE = {
	readOnly: true,
	whitelistedSourcesOnly: true,
	pseudonymized: true,
	description: "Lit localement les fichiers sur votre poste, n'émet que des compteurs pseudonymisés rattachés à votre fiche, aucun texte de conversation ni secret émis.",
	excludedData: [
		"prompts_and_messages",
		"assistant_responses_and_code",
		"tool_arguments_and_outputs",
		"personal_file_paths_and_project_names",
		"auth_tokens_oauth_accounts_and_env_secrets",
		"browser_cookies_keychain_and_local_storage",
		"private_mcp_server_and_tool_names",
		"private_custom_model_and_tool_names",
		"git_remote_urls_and_organizations"
	]
};
function createEmptyTokens() {
	return {
		inputTokens: 0,
		cachedInputTokens: 0,
		cacheCreationInputTokens: 0,
		outputTokens: 0,
		reasoningOutputTokens: 0,
		totalTokens: 0
	};
}
function addTokens(target, delta) {
	const input = nonNegativeInt(delta.inputTokens);
	const cached = nonNegativeInt(delta.cachedInputTokens);
	const cacheCreate = nonNegativeInt(delta.cacheCreationInputTokens);
	const output = nonNegativeInt(delta.outputTokens);
	const reasoning = nonNegativeInt(delta.reasoningOutputTokens);
	const explicitTotal = nonNegativeInt(delta.totalTokens);
	target.inputTokens += input;
	target.cachedInputTokens += cached;
	target.cacheCreationInputTokens += cacheCreate;
	target.outputTokens += output;
	target.reasoningOutputTokens += reasoning;
	target.totalTokens += explicitTotal > 0 ? explicitTotal : input + cached + cacheCreate + output;
}
function nonNegativeInt(value) {
	if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return 0;
	return Math.trunc(value);
}
/**
* Converts a file path into a safe SQLite read-only URI.
* - Without WAL (`wal: false`, default): uses `mode=ro&immutable=1` (zero writes, zero locking).
* - With WAL (`wal: true`): uses `mode=ro&readonly_shm=1` so uncheckpointed WAL pages are read
*   without modifying a single byte on disk.
*/
function toSqliteReadOnlyUri(filePath, options = {}) {
	const encoded = filePath.split("/").map((segment) => encodeURIComponent(segment)).join("/");
	return options.wal ? `file:${encoded}?mode=ro&readonly_shm=1` : `file:${encoded}?mode=ro&immutable=1`;
}
/**
* Opens a SQLite database strictly in read-only mode while properly reading active WAL journals.
* - If `<filePath>-wal` or `<filePath>-shm` exists, opens with `mode=ro&readonly_shm=1` and probes
*   readability, falling back cleanly to `mode=ro&immutable=1` if `readonly_shm=1` fails
*   (e.g. missing `-shm` or restricted permissions).
* - Otherwise opens directly with `mode=ro&immutable=1`.
*/
function openSqliteReadOnlySafe(filePath) {
	if (fs.existsSync(`${filePath}-wal`) || fs.existsSync(`${filePath}-shm`)) {
		let walDb = null;
		try {
			walDb = new DatabaseSync(toSqliteReadOnlyUri(filePath, { wal: true }));
			walDb.prepare("SELECT 1 FROM sqlite_master LIMIT 1").get();
			return walDb;
		} catch {
			try {
				walDb?.close();
			} catch {}
			return new DatabaseSync(toSqliteReadOnlyUri(filePath, { wal: false }));
		}
	}
	return new DatabaseSync(toSqliteReadOnlyUri(filePath, { wal: false }));
}
/**
* Normalizes Unix seconds (int/float), Unix milliseconds, or ISO-8601 strings
* into UTC epoch milliseconds. Returns null if invalid or out of plausible bounds.
*/
function normalizeTimestampMs(value) {
	if (value === null || value === void 0) return null;
	let ms;
	if (typeof value === "number") {
		if (!Number.isFinite(value) || value <= 0) return null;
		ms = value < 1e11 ? Math.round(value * 1e3) : Math.round(value);
	} else if (typeof value === "string") {
		const trimmed = value.trim();
		if (!trimmed) return null;
		if (/^\d+(\.\d+)?$/.test(trimmed)) {
			const n = Number(trimmed);
			if (!Number.isFinite(n) || n <= 0) return null;
			ms = n < 1e11 ? Math.round(n * 1e3) : Math.round(n);
		} else {
			const parsed = Date.parse(trimmed);
			if (!Number.isFinite(parsed)) return null;
			ms = parsed;
		}
	} else return null;
	if (ms < 15778368e5 || ms > 41024448e5) return null;
	return ms;
}
function toUtcDayKey(ms) {
	return new Date(ms).toISOString().slice(0, 10);
}
function buildDateRangeMetrics(minMs, maxMs, activeDaysSet, nowMs) {
	const firstActivityAt = minMs !== null ? toUtcDayKey(minMs) : null;
	const lastActivityAt = maxMs !== null ? toUtcDayKey(maxMs) : null;
	const seniorityDays = minMs !== null ? Math.max(1, Math.floor((Math.max(nowMs, minMs) - minMs) / 864e5) + 1) : 0;
	return {
		firstActivityAt,
		lastActivityAt,
		activeDays: activeDaysSet.size,
		seniorityDays
	};
}
const KNOWN_STANDARD_TOOLS = [
	"Bash",
	"Read",
	"Write",
	"Edit",
	"MultiEdit",
	"Glob",
	"Grep",
	"LS",
	"WebFetch",
	"WebSearch",
	"Task",
	"Agent",
	"TodoWrite",
	"TodoRead",
	"NotebookEdit",
	"NotebookRead",
	"SendMessage",
	"Yield",
	"Monitor",
	"TaskStop",
	"SubagentHandback",
	"ScheduleWakeup",
	"Cron",
	"AskUserQuestion",
	"EnterPlanMode",
	"ExitPlanMode",
	"Skill",
	"ToolSearch",
	"shell",
	"exec",
	"exec_command",
	"apply_patch",
	"view_file",
	"list_dir",
	"search",
	"commandExecution",
	"webSearch",
	"agentMessage",
	"userMessage",
	"reasoning"
];
const KNOWN_STANDARD_TOOLS_EXACT = new Set(KNOWN_STANDARD_TOOLS);
const KNOWN_STANDARD_TOOLS_BY_LOWER = /* @__PURE__ */ new Map();
for (const tool of KNOWN_STANDARD_TOOLS) {
	const key = tool.toLowerCase();
	if (!KNOWN_STANDARD_TOOLS_BY_LOWER.has(key)) KNOWN_STANDARD_TOOLS_BY_LOWER.set(key, tool);
}
/**
* Classifies and sanitizes a tool name against a strict closed allowlist:
* - Any MCP tool (`mcp__*`, `mcp:*`, `mcp_*`, `<server>__<tool>`) is bucketed under `"mcp"`
*   without ever exposing private server names or internal tool names in the report.
* - Standard built-in tools are emitted ONLY if they match the closed allowlist of known tools;
*   every other tool name is collapsed into `"custom_tool"`.
*/
function sanitizeToolName(rawName) {
	if (typeof rawName !== "string") return null;
	const trimmed = rawName.trim();
	if (!trimmed) return null;
	const lower = trimmed.toLowerCase();
	if (lower.startsWith("mcp__") || lower.startsWith("mcp:") || lower.startsWith("mcp_") || lower.includes("__mcp__") || trimmed.includes("__")) {
		let serverPart = "unknown";
		if (lower.startsWith("mcp__")) serverPart = trimmed.split("__")[1] || "unknown";
		else if (trimmed.includes("__")) serverPart = trimmed.split("__")[0] || "unknown";
		else if (lower.startsWith("mcp:")) serverPart = trimmed.split(":")[1] || "unknown";
		else serverPart = trimmed.split("_")[1] || "unknown";
		return {
			category: "mcp",
			displayName: "mcp",
			mcpServerFingerprint: crypto.createHash("sha256").update(serverPart.toLowerCase()).digest("hex").slice(0, 12)
		};
	}
	if (trimmed.includes("/") || trimmed.includes("\\") || trimmed.includes("@") || trimmed.includes(":") || trimmed.includes(" ") || trimmed.includes("=")) return {
		category: "standard",
		displayName: "custom_tool"
	};
	if (KNOWN_STANDARD_TOOLS_EXACT.has(trimmed)) return {
		category: "standard",
		displayName: trimmed
	};
	const canonical = KNOWN_STANDARD_TOOLS_BY_LOWER.get(lower);
	if (canonical) return {
		category: "standard",
		displayName: canonical
	};
	return {
		category: "standard",
		displayName: "custom_tool"
	};
}
const SAFE_PUBLIC_MODEL_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/;
const PUBLIC_MODEL_HYPHEN_PREFIXES = [
	"gpt-",
	"claude-",
	"gemini-",
	"glm-",
	"command-",
	"grok-",
	"phi-"
];
const PUBLIC_MODEL_SHORT_FAMILIES = [
	"o1",
	"o3",
	"o4"
];
const PUBLIC_MODEL_NAMED_FAMILIES = [
	"codex",
	"chatgpt",
	"gemma",
	"llama",
	"mistral",
	"mixtral",
	"codestral",
	"deepseek",
	"qwen",
	"kimi",
	"moonshot",
	"sonar"
];
function isKnownPublicModel(lower) {
	for (const prefix of PUBLIC_MODEL_HYPHEN_PREFIXES) if (lower.startsWith(prefix)) return true;
	for (const family of PUBLIC_MODEL_SHORT_FAMILIES) if (lower === family || lower.startsWith(`${family}-`) || lower.startsWith(`${family}.`)) return true;
	for (const family of PUBLIC_MODEL_NAMED_FAMILIES) if (lower === family || lower.startsWith(`${family}-`) || lower.startsWith(`${family}.`) || lower.startsWith(`${family}_`) || lower.startsWith(family) && /^\d/.test(lower.slice(family.length))) return true;
	return false;
}
/**
* Only emits well-known public model names matching a strict closed list of public prefixes/families.
* Any model containing `@`, `/`, `:`, paths, or unknown/internal deployment names is collapsed into `"custom"`.
*/
function sanitizeModelName(rawModel) {
	if (typeof rawModel !== "string") return null;
	const trimmed = rawModel.trim();
	if (!trimmed) return null;
	if (trimmed.includes("/") || trimmed.includes("\\") || trimmed.includes("@") || trimmed.includes(":") || trimmed.includes("=") || /\s/.test(trimmed) || !SAFE_PUBLIC_MODEL_RE.test(trimmed)) return "custom";
	return isKnownPublicModel(trimmed.toLowerCase()) ? trimmed : "custom";
}
const SAFE_ENUM_RE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,47}$/;
function sanitizeEnumLabel(raw) {
	if (typeof raw !== "string") return "unknown";
	const trimmed = raw.trim();
	if (!trimmed) return "unknown";
	if (trimmed.includes("/") || trimmed.includes("\\") || trimmed.includes(" ")) return "other";
	return SAFE_ENUM_RE.test(trimmed) ? trimmed : "other";
}
const PUBLIC_MODEL_PROVIDERS = /* @__PURE__ */ new Set([
	"openai",
	"anthropic",
	"google",
	"gemini",
	"mistral",
	"azure",
	"bedrock",
	"vertex",
	"openrouter",
	"ollama",
	"groq",
	"deepseek",
	"xai",
	"cohere",
	"together",
	"fireworks",
	"github",
	"lmstudio"
]);
/**
* Only emits well-known public model providers; private/enterprise gateways
* (e.g. internal company proxies) are collapsed into "custom" to prevent leaks.
*/
function sanitizeModelProvider(raw) {
	if (typeof raw !== "string") return "unknown";
	const normalized = raw.trim().toLowerCase();
	if (!normalized) return "unknown";
	return PUBLIC_MODEL_PROVIDERS.has(normalized) ? normalized : "custom";
}
function incrementCounter(map, key, by = 1) {
	map[key] = (map[key] ?? 0) + by;
}
function sortRecordByValueDesc(record) {
	const entries = Object.entries(record).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
	const out = {};
	for (const [k, v] of entries) out[k] = v;
	return out;
}
function computeMedian(values) {
	if (values.length === 0) return null;
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	if (sorted.length % 2 === 1) return sorted[mid] ?? null;
	const a = sorted[mid - 1];
	const b = sorted[mid];
	if (a === void 0 || b === void 0) return null;
	return Math.round((a + b) / 2);
}
/**
* Extracts a safe sanitized UTC day string (YYYY-MM-DD) from a date-like value.
* Returns null if not a valid date.
*/
function sanitizeIsoDate(raw) {
	const ms = normalizeTimestampMs(raw);
	if (ms === null) return null;
	return toUtcDayKey(ms);
}
// ../../packages/local-scanner/dist/claude-scanner.js
const DEFAULT_FAST_MAX_BYTES = 536870912;
const MAX_FULL_LINE_BYTES = 262144;
const EDGE_CAPTURE_BYTES = 8192;
const CONCURRENCY = 6;
const NEEDLE_ASSISTANT_COMPACT = Buffer.from("\"type\":\"assistant\"", "utf8");
const NEEDLE_ASSISTANT_SPACED = Buffer.from("\"type\": \"assistant\"", "utf8");
const NEEDLE_USER_COMPACT = Buffer.from("\"type\":\"user\"", "utf8");
const NEEDLE_USER_SPACED = Buffer.from("\"type\": \"user\"", "utf8");
const NEEDLE_THINKING_COMPACT = Buffer.from("\"type\":\"thinking\"", "utf8");
const NEEDLE_THINKING_SPACED = Buffer.from("\"type\": \"thinking\"", "utf8");
const NEEDLE_REDACTED_THINKING = Buffer.from("\"redacted_thinking\"", "utf8");
const NEEDLE_USAGE = Buffer.from("\"usage\":", "utf8");
const NEEDLE_TIMESTAMP = Buffer.from("\"timestamp\":", "utf8");
function recordDate$1(ms, state) {
	if (ms === null) return;
	if (state.minMs === null || ms < state.minMs) state.minMs = ms;
	if (state.maxMs === null || ms > state.maxMs) state.maxMs = ms;
	state.days.add(toUtcDayKey(ms));
}
function countDirectoryEntries(dirPath) {
	if (!fs.existsSync(dirPath)) return 0;
	try {
		const entries = fs.readdirSync(dirPath, { withFileTypes: true });
		let count = 0;
		for (const entry of entries) {
			if (entry.name.startsWith(".")) continue;
			count += 1;
		}
		return count;
	} catch {
		return 0;
	}
}
function scanLocalSetup(claudeDir) {
	return {
		skillsCount: countDirectoryEntries(path.join(claudeDir, "skills")),
		hooksCount: countDirectoryEntries(path.join(claudeDir, "hooks")),
		agentsCount: countDirectoryEntries(path.join(claudeDir, "agents")),
		commandsCount: countDirectoryEntries(path.join(claudeDir, "commands")),
		pluginsCount: countDirectoryEntries(path.join(claudeDir, "plugins"))
	};
}
async function scanHistoryJsonl(claudeDir, dateState, warnings) {
	const metrics = {
		available: false,
		entriesCount: 0,
		firstActivityAt: null,
		lastActivityAt: null
	};
	const histPath = path.join(claudeDir, "history.jsonl");
	if (!fs.existsSync(histPath)) return metrics;
	let minMs = null;
	let maxMs = null;
	try {
		metrics.available = true;
		const stream = fs.createReadStream(histPath, { encoding: "utf8" });
		const rl = readline.createInterface({
			input: stream,
			crlfDelay: 1e400
		});
		const tsRe = /"timestamp"\s*:\s*(\d+(?:\.\d+)?|"[^"]{8,40}")/;
		for await (const line of rl) {
			if (!line.trim()) continue;
			metrics.entriesCount += 1;
			const m = tsRe.exec(line);
			if (m?.[1]) {
				const ms = normalizeTimestampMs(m[1].startsWith("\"") ? m[1].slice(1, -1) : Number(m[1]));
				if (ms !== null) {
					if (minMs === null || ms < minMs) minMs = ms;
					if (maxMs === null || ms > maxMs) maxMs = ms;
					recordDate$1(ms, dateState);
				}
			}
		}
	} catch {
		warnings.push("claude:history.jsonl_unreadable");
	}
	metrics.firstActivityAt = minMs !== null ? toUtcDayKey(minMs) : null;
	metrics.lastActivityAt = maxMs !== null ? toUtcDayKey(maxMs) : null;
	return metrics;
}
function scanGlobalClaudeJson(cfgPath, dateState, warnings) {
	const metrics = {
		available: false,
		numStartups: 0,
		firstTokenDate: null,
		firstStartTime: null,
		mcpEverConnected: false,
		distinctProjectsCount: 0,
		totalLinesAdded: 0,
		totalLinesRemoved: 0
	};
	if (!fs.existsSync(cfgPath)) return metrics;
	try {
		const raw = fs.readFileSync(cfgPath, "utf8");
		const parsed = JSON.parse(raw);
		metrics.available = true;
		metrics.numStartups = nonNegativeInt(parsed.numStartups);
		const firstToken = sanitizeIsoDate(parsed.claudeCodeFirstTokenDate);
		if (firstToken) {
			metrics.firstTokenDate = firstToken;
			recordDate$1(normalizeTimestampMs(firstToken), dateState);
		}
		const firstStart = sanitizeIsoDate(parsed.firstStartTime);
		if (firstStart) {
			metrics.firstStartTime = firstStart;
			recordDate$1(normalizeTimestampMs(firstStart), dateState);
		}
		const mcpConnectedRaw = parsed.claudeAiMcpEverConnected;
		if (typeof mcpConnectedRaw === "boolean") metrics.mcpEverConnected = mcpConnectedRaw;
		else if (mcpConnectedRaw && typeof mcpConnectedRaw === "object") metrics.mcpEverConnected = Object.keys(mcpConnectedRaw).length > 0;
		if (parsed.projects && typeof parsed.projects === "object" && !Array.isArray(parsed.projects)) {
			const entries = Object.values(parsed.projects);
			metrics.distinctProjectsCount = entries.length;
			for (const entry of entries) {
				if (!entry || typeof entry !== "object") continue;
				const proj = entry;
				metrics.totalLinesAdded += nonNegativeInt(proj.lastLinesAdded);
				metrics.totalLinesRemoved += nonNegativeInt(proj.lastLinesRemoved);
			}
		}
	} catch {
		warnings.push("claude:.claude.json_unreadable");
	}
	return metrics;
}
function recordFileDate(ms, res) {
	if (ms === null) return;
	if (res.minMs === null || ms < res.minMs) res.minMs = ms;
	if (res.maxMs === null || ms > res.maxMs) res.maxMs = ms;
	res.days.add(toUtcDayKey(ms));
}
function upsertMessageUsage(res, msgKey, input, cached, cacheCreate, output, model, isSubagent) {
	const prev = res.messages.get(msgKey);
	if (!prev) {
		res.messages.set(msgKey, {
			inputTokens: input,
			cachedInputTokens: cached,
			cacheCreationInputTokens: cacheCreate,
			outputTokens: output,
			model,
			isSubagent
		});
		return;
	}
	if (input > prev.inputTokens) prev.inputTokens = input;
	if (cached > prev.cachedInputTokens) prev.cachedInputTokens = cached;
	if (cacheCreate > prev.cacheCreationInputTokens) prev.cacheCreationInputTokens = cacheCreate;
	if (output > prev.outputTokens) prev.outputTokens = output;
	if (!prev.model && model) prev.model = model;
	if (isSubagent) prev.isSubagent = true;
}
function recordToolUse(res, seenToolUseIds, rawName, rawId) {
	if (typeof rawId === "string" && rawId.length > 0) {
		if (seenToolUseIds.has(rawId)) return;
		seenToolUseIds.add(rawId);
	}
	const info = sanitizeToolName(rawName);
	if (!info) return;
	res.toolCalls.set(info.displayName, (res.toolCalls.get(info.displayName) ?? 0) + 1);
	if (info.category === "mcp") {
		res.mcpToolCalls += 1;
		if (info.mcpServerFingerprint) res.mcpServerFingerprints.add(info.mcpServerFingerprint);
	}
}
function processNormalLine(lineBuf, res, seenToolUseIds, synthCounter) {
	if (!(lineBuf.indexOf(NEEDLE_ASSISTANT_COMPACT) !== -1 || lineBuf.indexOf(NEEDLE_ASSISTANT_SPACED) !== -1)) {
		if (res.validMessagesCount === 0 && (lineBuf.indexOf(NEEDLE_USER_COMPACT) !== -1 || lineBuf.indexOf(NEEDLE_USER_SPACED) !== -1)) {
			try {
				const probe = JSON.parse(lineBuf.toString("utf8"));
				if (probe && probe.type === "user") {
					res.validMessagesCount += 1;
					recordFileDate(normalizeTimestampMs(probe.timestamp), res);
				}
			} catch {}
			return;
		}
		if (res.minMs === null && lineBuf.length <= 8192 && lineBuf.indexOf(NEEDLE_TIMESTAMP) !== -1) {
			const snippet = lineBuf.toString("utf8");
			const m = /"timestamp"\s*:\s*"([^"]{10,40})"/.exec(snippet);
			if (m?.[1]) recordFileDate(normalizeTimestampMs(m[1]), res);
		}
		return;
	}
	let parsed;
	try {
		parsed = JSON.parse(lineBuf.toString("utf8"));
	} catch {
		return;
	}
	if (parsed.type !== "assistant") return;
	res.validMessagesCount += 1;
	recordFileDate(normalizeTimestampMs(parsed.timestamp), res);
	const isSidechain = parsed.isSidechain === true || typeof parsed.agentId === "string" && parsed.agentId.length > 0 || res.isSubagentFile;
	if (isSidechain) res.isSubagentFile = true;
	const msg = parsed.message && typeof parsed.message === "object" ? parsed.message : null;
	if (!msg) return;
	const model = sanitizeModelName(msg.model);
	const usage = msg.usage && typeof msg.usage === "object" ? msg.usage : null;
	const msgId = typeof msg.id === "string" && msg.id.length > 0 ? msg.id : `__anon_${++synthCounter.n}`;
	if (usage) upsertMessageUsage(res, msgId, nonNegativeInt(usage.input_tokens), nonNegativeInt(usage.cache_read_input_tokens), nonNegativeInt(usage.cache_creation_input_tokens), nonNegativeInt(usage.output_tokens), model, isSidechain);
	let lineThinkingBlocks = 0;
	if (Array.isArray(msg.content)) for (const block of msg.content) {
		if (!block || typeof block !== "object") continue;
		const b = block;
		if (b.type === "tool_use") recordToolUse(res, seenToolUseIds, b.name, b.id);
		else if (b.type === "thinking" || b.type === "redacted_thinking") lineThinkingBlocks += 1;
	}
	if (lineThinkingBlocks > 0) {
		const prevThinking = res.thinkingByMessage.get(msgId) ?? 0;
		if (lineThinkingBlocks > prevThinking) res.thinkingByMessage.set(msgId, lineThinkingBlocks);
	}
}
/**
* Handles oversized lines (> 256 KB) using ONLY the 8 KB head and 8 KB tail slices,
* avoiding V8 string allocation for multi-megabyte base64/tool_result blobs.
*/
function processOversizedLine(headBuf, tailBuf, res, seenToolUseIds, synthCounter) {
	if (!(headBuf.indexOf(NEEDLE_ASSISTANT_COMPACT) !== -1 || headBuf.indexOf(NEEDLE_ASSISTANT_SPACED) !== -1 || tailBuf.indexOf(NEEDLE_ASSISTANT_COMPACT) !== -1 || tailBuf.indexOf(NEEDLE_ASSISTANT_SPACED) !== -1)) {
		if (res.validMessagesCount === 0 && (headBuf.indexOf(NEEDLE_USER_COMPACT) !== -1 || headBuf.indexOf(NEEDLE_USER_SPACED) !== -1 || tailBuf.indexOf(NEEDLE_USER_COMPACT) !== -1 || tailBuf.indexOf(NEEDLE_USER_SPACED) !== -1)) res.validMessagesCount += 1;
		return;
	}
	res.validMessagesCount += 1;
	const edges = `${headBuf.toString("utf8")}\n${tailBuf.toString("utf8")}`;
	const tsMatch = /"timestamp"\s*:\s*"([^"]{10,40})"/.exec(edges);
	if (tsMatch?.[1]) recordFileDate(normalizeTimestampMs(tsMatch[1]), res);
	const isSidechain = /"isSidechain"\s*:\s*true/.test(edges) || /"agentId"\s*:\s*"[^"]+"/.test(edges) || res.isSubagentFile;
	if (isSidechain) res.isSubagentFile = true;
	const modelMatch = /"model"\s*:\s*"([^"]{2,80})"/.exec(edges);
	const model = modelMatch?.[1] ? sanitizeModelName(modelMatch[1]) : null;
	const msgId = /"message"\s*:\s*\{[^]{0,300}?"id"\s*:\s*"([^"]{4,80})"/.exec(edges)?.[1] ?? `__oversized_${++synthCounter.n}`;
	if (headBuf.indexOf(NEEDLE_USAGE) !== -1 || tailBuf.indexOf(NEEDLE_USAGE) !== -1) {
		const input = Number(/"input_tokens"\s*:\s*(\d+)/.exec(edges)?.[1] ?? 0);
		const cached = Number(/"cache_read_input_tokens"\s*:\s*(\d+)/.exec(edges)?.[1] ?? 0);
		const cacheCreate = Number(/"cache_creation_input_tokens"\s*:\s*(\d+)/.exec(edges)?.[1] ?? 0);
		const output = Number(/"output_tokens"\s*:\s*(\d+)/.exec(edges)?.[1] ?? 0);
		if (input > 0 || cached > 0 || cacheCreate > 0 || output > 0) upsertMessageUsage(res, msgId, input, cached, cacheCreate, output, model, isSidechain);
	}
	if (headBuf.indexOf(NEEDLE_THINKING_COMPACT) !== -1 || headBuf.indexOf(NEEDLE_THINKING_SPACED) !== -1 || tailBuf.indexOf(NEEDLE_THINKING_COMPACT) !== -1 || tailBuf.indexOf(NEEDLE_THINKING_SPACED) !== -1 || headBuf.indexOf(NEEDLE_REDACTED_THINKING) !== -1 || tailBuf.indexOf(NEEDLE_REDACTED_THINKING) !== -1) {
		if ((res.thinkingByMessage.get(msgId) ?? 0) < 1) res.thinkingByMessage.set(msgId, 1);
	}
	const toolRe = /"type"\s*:\s*"tool_use"\s*,\s*"id"\s*:\s*"([^"]{2,80})"\s*,\s*"name"\s*:\s*"([^"]{1,120})"/g;
	let tm;
	while ((tm = toolRe.exec(edges)) !== null) recordToolUse(res, seenToolUseIds, tm[2], tm[1]);
}
async function scanSingleClaudeJsonl(filePath, pathIndicatesSubagent) {
	const res = {
		bytesRead: 0,
		isSubagentFile: pathIndicatesSubagent,
		validMessagesCount: 0,
		assistantTurns: 0,
		subagentTurns: 0,
		thinkingBlocksCount: 0,
		thinkingByMessage: /* @__PURE__ */ new Map(),
		messages: /* @__PURE__ */ new Map(),
		toolCalls: /* @__PURE__ */ new Map(),
		mcpToolCalls: 0,
		mcpServerFingerprints: /* @__PURE__ */ new Set(),
		minMs: null,
		maxMs: null,
		days: /* @__PURE__ */ new Set()
	};
	const seenToolUseIds = /* @__PURE__ */ new Set();
	const synthCounter = { n: 0 };
	let lineParts = [];
	let lineLen = 0;
	let oversized = false;
	let headBuf = Buffer.alloc(0);
	let tailBuf = Buffer.alloc(0);
	const appendSegment = (seg) => {
		if (seg.length === 0) return;
		if (!oversized) {
			if (lineLen + seg.length <= MAX_FULL_LINE_BYTES) {
				lineParts.push(seg);
				lineLen += seg.length;
				return;
			}
			oversized = true;
			const combined = lineParts.length === 1 ? lineParts[0] : Buffer.concat(lineParts, lineLen);
			lineParts = [];
			headBuf = combined.subarray(0, Math.min(EDGE_CAPTURE_BYTES, combined.length));
			if (headBuf.length < EDGE_CAPTURE_BYTES) {
				const need = EDGE_CAPTURE_BYTES - headBuf.length;
				headBuf = Buffer.concat([headBuf, seg.subarray(0, Math.min(need, seg.length))]);
			}
			tailBuf = seg.length >= EDGE_CAPTURE_BYTES ? Buffer.from(seg.subarray(seg.length - EDGE_CAPTURE_BYTES)) : Buffer.concat([combined.subarray(Math.max(0, combined.length - (EDGE_CAPTURE_BYTES - seg.length))), seg]);
			lineLen += seg.length;
			return;
		}
		lineLen += seg.length;
		if (seg.length >= EDGE_CAPTURE_BYTES) tailBuf = Buffer.from(seg.subarray(seg.length - EDGE_CAPTURE_BYTES));
		else {
			const keepFromOld = Math.max(0, EDGE_CAPTURE_BYTES - seg.length);
			const oldSlice = tailBuf.subarray(Math.max(0, tailBuf.length - keepFromOld));
			tailBuf = Buffer.concat([oldSlice, seg]);
		}
	};
	const flushLine = () => {
		if (lineLen === 0) return;
		if (oversized) processOversizedLine(headBuf, tailBuf, res, seenToolUseIds, synthCounter);
		else processNormalLine(lineParts.length === 1 ? lineParts[0] : Buffer.concat(lineParts, lineLen), res, seenToolUseIds, synthCounter);
		lineParts = [];
		lineLen = 0;
		oversized = false;
		headBuf = Buffer.alloc(0);
		tailBuf = Buffer.alloc(0);
	};
	const stream = fs.createReadStream(filePath, { highWaterMark: 1048576 });
	for await (const rawChunk of stream) {
		const chunk = Buffer.isBuffer(rawChunk) ? rawChunk : Buffer.from(rawChunk);
		res.bytesRead += chunk.length;
		let start = 0;
		while (start < chunk.length) {
			const nl = chunk.indexOf(10, start);
			if (nl === -1) {
				appendSegment(Buffer.from(chunk.subarray(start)));
				break;
			}
			const end = nl > start && chunk[nl - 1] === 13 ? nl - 1 : nl;
			if (lineLen === 0 && !oversized && end - start <= MAX_FULL_LINE_BYTES) {
				if (end > start) processNormalLine(chunk.subarray(start, end), res, seenToolUseIds, synthCounter);
			} else {
				if (end > start) appendSegment(Buffer.from(chunk.subarray(start, end)));
				flushLine();
			}
			start = nl + 1;
		}
	}
	flushLine();
	res.assistantTurns = res.messages.size;
	for (const m of res.messages.values()) if (m.isSubagent) res.subagentTurns += 1;
	let thinkingSum = 0;
	for (const count of res.thinkingByMessage.values()) thinkingSum += count;
	res.thinkingBlocksCount = thinkingSum;
	return res;
}
function collectClaudeProjectFiles(dir, out) {
	if (!fs.existsSync(dir)) return;
	let entries;
	try {
		entries = fs.readdirSync(dir, { withFileTypes: true });
	} catch {
		return;
	}
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) collectClaudeProjectFiles(fullPath, out);
		else if (entry.isFile() && entry.name.endsWith(".jsonl")) {
			if (/\.orphaned-[^/]*\.jsonl$/i.test(entry.name)) continue;
			try {
				const st = fs.statSync(fullPath);
				if (st.size === 0) continue;
				const pathIndicatesSubagent = fullPath.includes(`${path.sep}subagents${path.sep}`) || entry.name.startsWith("agent-");
				out.push({
					fullPath,
					size: st.size,
					mtimeMs: st.mtimeMs,
					pathIndicatesSubagent
				});
			} catch {}
		}
	}
}
async function scanClaudeCode(ctx) {
	const claudeDir = ctx.claudeDir ?? path.join(ctx.homeDir, ".claude");
	const claudeJsonPath = ctx.claudeJsonPath ?? (ctx.claudeDir && fs.existsSync(path.join(ctx.claudeDir, ".claude.json")) ? path.join(ctx.claudeDir, ".claude.json") : path.join(ctx.homeDir, ".claude.json"));
	const dateState = {
		minMs: null,
		maxMs: null,
		days: /* @__PURE__ */ new Set()
	};
	const mcpServerFingerprints = /* @__PURE__ */ new Set();
	const warnings = [];
	const effectiveMaxBytes = ctx.maxBytes !== null ? ctx.maxBytes : ctx.fast ? DEFAULT_FAST_MAX_BYTES : null;
	const sampling = {
		mode: ctx.fast ? "fast" : ctx.sinceDays !== null || ctx.maxBytes !== null ? "filtered" : "full",
		sinceDays: ctx.sinceDays,
		maxBytes: effectiveMaxBytes,
		truncatedByMaxBytes: false,
		filesSkippedByDate: 0,
		bytesScanned: 0
	};
	if (!fs.existsSync(claudeDir) && !fs.existsSync(claudeJsonPath)) return {
		metrics: {
			detected: false,
			mainSessionsCount: 0,
			subagentSessionsCount: 0,
			assistantTurnsCount: 0,
			subagentTurnsCount: 0,
			thinkingBlocksCount: 0,
			filesScanned: 0,
			bytesScanned: 0,
			tokens: createEmptyTokens(),
			modelsUsed: {},
			toolCallsByName: {},
			totalToolCalls: 0,
			mcpToolCalls: 0,
			distinctMcpServers: 0,
			localSetup: {
				skillsCount: 0,
				hooksCount: 0,
				agentsCount: 0,
				commandsCount: 0,
				pluginsCount: 0
			},
			history: {
				available: false,
				entriesCount: 0,
				firstActivityAt: null,
				lastActivityAt: null
			},
			globalConfig: {
				available: false,
				numStartups: 0,
				firstTokenDate: null,
				firstStartTime: null,
				mcpEverConnected: false,
				distinctProjectsCount: 0,
				totalLinesAdded: 0,
				totalLinesRemoved: 0
			},
			dateRange: buildDateRangeMetrics(null, null, /* @__PURE__ */ new Set(), ctx.nowMs),
			sampling,
			warnings
		},
		activeDays: dateState.days,
		minTimestampMs: null,
		maxTimestampMs: null,
		mcpServerFingerprints
	};
	const localSetup = scanLocalSetup(claudeDir);
	const globalConfig = scanGlobalClaudeJson(claudeJsonPath, dateState, warnings);
	const history = await scanHistoryJsonl(claudeDir, dateState, warnings);
	const projectsDir = path.join(claudeDir, "projects");
	const allFiles = [];
	collectClaudeProjectFiles(projectsDir, allFiles);
	allFiles.sort((a, b) => b.mtimeMs - a.mtimeMs);
	const selectedFiles = [];
	let plannedBytes = 0;
	for (const f of allFiles) {
		if (ctx.sinceMs !== null && f.mtimeMs < ctx.sinceMs) {
			sampling.filesSkippedByDate += 1;
			continue;
		}
		if (effectiveMaxBytes !== null && plannedBytes >= effectiveMaxBytes) {
			sampling.truncatedByMaxBytes = true;
			break;
		}
		selectedFiles.push(f);
		plannedBytes += f.size;
	}
	const tokens = createEmptyTokens();
	const modelsUsed = {};
	const toolCallsByName = {};
	let mainSessionsCount = 0;
	let subagentSessionsCount = 0;
	let assistantTurnsCount = 0;
	let subagentTurnsCount = 0;
	let thinkingBlocksCount = 0;
	let totalToolCalls = 0;
	let mcpToolCalls = 0;
	let filesScanned = 0;
	let bytesScanned = 0;
	let nextIdx = 0;
	const worker = async () => {
		while (true) {
			const idx = nextIdx;
			nextIdx += 1;
			if (idx >= selectedFiles.length) return;
			const file = selectedFiles[idx];
			try {
				const res = await scanSingleClaudeJsonl(file.fullPath, file.pathIndicatesSubagent);
				bytesScanned += res.bytesRead;
				if (!(res.validMessagesCount > 0 || res.assistantTurns > 0 || res.toolCalls.size > 0 || res.thinkingBlocksCount > 0)) continue;
				filesScanned += 1;
				if (res.isSubagentFile) subagentSessionsCount += 1;
				else mainSessionsCount += 1;
				assistantTurnsCount += res.assistantTurns;
				subagentTurnsCount += res.subagentTurns;
				thinkingBlocksCount += res.thinkingBlocksCount;
				for (const msg of res.messages.values()) {
					addTokens(tokens, {
						inputTokens: msg.inputTokens,
						cachedInputTokens: msg.cachedInputTokens,
						cacheCreationInputTokens: msg.cacheCreationInputTokens,
						outputTokens: msg.outputTokens
					});
					if (msg.model) incrementCounter(modelsUsed, msg.model);
				}
				for (const [toolName, count] of res.toolCalls.entries()) {
					totalToolCalls += count;
					incrementCounter(toolCallsByName, toolName, count);
				}
				mcpToolCalls += res.mcpToolCalls;
				for (const fp of res.mcpServerFingerprints) mcpServerFingerprints.add(fp);
				recordDate$1(res.minMs, dateState);
				recordDate$1(res.maxMs, dateState);
				for (const d of res.days) dateState.days.add(d);
			} catch {
				warnings.push("claude:project_jsonl_unreadable");
			}
		}
	};
	const workerCount = Math.min(CONCURRENCY, Math.max(1, selectedFiles.length));
	if (selectedFiles.length > 0) await Promise.all(Array.from({ length: workerCount }, () => worker()));
	sampling.bytesScanned = bytesScanned;
	return {
		metrics: {
			detected: filesScanned > 0 || history.available || globalConfig.available || localSetup.skillsCount > 0 || localSetup.hooksCount > 0 || localSetup.agentsCount > 0 || localSetup.commandsCount > 0 || localSetup.pluginsCount > 0,
			mainSessionsCount,
			subagentSessionsCount,
			assistantTurnsCount,
			subagentTurnsCount,
			thinkingBlocksCount,
			filesScanned,
			bytesScanned,
			tokens,
			modelsUsed: sortRecordByValueDesc(modelsUsed),
			toolCallsByName: sortRecordByValueDesc(toolCallsByName),
			totalToolCalls,
			mcpToolCalls,
			distinctMcpServers: mcpServerFingerprints.size,
			localSetup,
			history,
			globalConfig,
			dateRange: buildDateRangeMetrics(dateState.minMs, dateState.maxMs, dateState.days, ctx.nowMs),
			sampling,
			warnings
		},
		activeDays: dateState.days,
		minTimestampMs: dateState.minMs,
		maxTimestampMs: dateState.maxMs,
		mcpServerFingerprints
	};
}
// ../../packages/local-scanner/node_modules/fzstd/esm/index.mjs
var ab = ArrayBuffer;
var u8 = Uint8Array;
var u16 = Uint16Array;
var i16 = Int16Array;
var i32 = Int32Array;
var slc = function(v, s, e) {
	if (u8.prototype.slice) return u8.prototype.slice.call(v, s, e);
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	var n = new u8(e - s);
	n.set(v.subarray(s, e));
	return n;
};
var fill = function(v, n, s, e) {
	if (u8.prototype.fill) return u8.prototype.fill.call(v, n, s, e);
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	for (; s < e; ++s) v[s] = n;
	return v;
};
var cpw = function(v, t, s, e) {
	if (u8.prototype.copyWithin) return u8.prototype.copyWithin.call(v, t, s, e);
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	while (s < e) v[t++] = v[s++];
};
var ec = [
	"invalid zstd data",
	"window size too large (>2046MB)",
	"invalid block type",
	"FSE accuracy too high",
	"match distance too far back",
	"unexpected EOF"
];
var err = function(ind, msg, nt) {
	var e = new Error(msg || ec[ind]);
	e.code = ind;
	if (Error.captureStackTrace) Error.captureStackTrace(e, err);
	if (!nt) throw e;
	return e;
};
var rb = function(d, b, n) {
	var i = 0, o = 0;
	for (; i < n; ++i) o |= d[b++] << (i << 3);
	return o;
};
var b4 = function(d, b) {
	return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var rzfh = function(dat, w) {
	var n3 = dat[0] | dat[1] << 8 | dat[2] << 16;
	if (n3 == 3126568 && dat[3] == 253) {
		var flg = dat[4];
		var ss = flg >> 5 & 1, cc = flg >> 2 & 1, df = flg & 3, fcf = flg >> 6;
		if (flg & 8) err(0);
		var bt = 6 - ss;
		var db = df == 3 ? 4 : df;
		var di = rb(dat, bt, db);
		bt += db;
		var fsb = fcf ? 1 << fcf : ss;
		var fss = rb(dat, bt, fsb) + (fcf == 1 && 256);
		var ws = fss;
		if (!ss) {
			var wb = 1 << 10 + (dat[5] >> 3);
			ws = wb + (wb >> 3) * (dat[5] & 7);
		}
		if (ws > 0x7fe00000) err(1);
		var buf = new u8((w == 1 ? fss || ws : w ? 0 : ws) + 12);
		buf[0] = 1, buf[4] = 4, buf[8] = 8;
		return {
			b: bt + fsb,
			y: 0,
			l: 0,
			d: di,
			w: w && w != 1 ? w : buf.subarray(12),
			e: ws,
			o: new i32(buf.buffer, 0, 3),
			u: fss,
			c: cc,
			m: Math.min(131072, ws)
		};
	} else if ((n3 >> 4 | dat[3] << 20) == 25481893) return b4(dat, 4) + 8;
	err(0);
};
var msb = function(val) {
	var bits = 0;
	for (; 1 << bits <= val; ++bits);
	return bits - 1;
};
var rfse = function(dat, bt, mal) {
	var tpos = (bt << 3) + 4;
	var al = (dat[bt] & 15) + 5;
	if (al > mal) err(3);
	var sz = 1 << al;
	var probs = sz, sym = -1, re = -1, i = -1, ht = sz;
	var buf = new ab(512 + (sz << 2));
	var freq = new i16(buf, 0, 256);
	var dstate = new u16(buf, 0, 256);
	var nstate = new u16(buf, 512, sz);
	var bb1 = 512 + (sz << 1);
	var syms = new u8(buf, bb1, sz);
	var nbits = new u8(buf, bb1 + sz);
	while (sym < 255 && probs > 0) {
		var bits = msb(probs + 1);
		var cbt = tpos >> 3;
		var msk = (1 << bits + 1) - 1;
		var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (tpos & 7) & msk;
		var msk1fb = (1 << bits) - 1;
		var msv = msk - probs - 1;
		var sval = val & msk1fb;
		if (sval < msv) tpos += bits, val = sval;
		else {
			tpos += bits + 1;
			if (val > msk1fb) val -= msv;
		}
		freq[++sym] = --val;
		if (val == -1) {
			probs += val;
			syms[--ht] = sym;
		} else probs -= val;
		if (!val) do {
			var rbt = tpos >> 3;
			re = (dat[rbt] | dat[rbt + 1] << 8) >> (tpos & 7) & 3;
			tpos += 2;
			sym += re;
		} while (re == 3);
	}
	if (sym > 255 || probs) err(0);
	var sympos = 0;
	var sstep = (sz >> 1) + (sz >> 3) + 3;
	var smask = sz - 1;
	for (var s = 0; s <= sym; ++s) {
		var sf = freq[s];
		if (sf < 1) {
			dstate[s] = -sf;
			continue;
		}
		for (i = 0; i < sf; ++i) {
			syms[sympos] = s;
			do
				sympos = sympos + sstep & smask;
			while (sympos >= ht);
		}
	}
	if (sympos) err(0);
	for (i = 0; i < sz; ++i) {
		var ns = dstate[syms[i]]++;
		var nb = nbits[i] = al - msb(ns);
		nstate[i] = (ns << nb) - sz;
	}
	return [tpos + 7 >> 3, {
		b: al,
		s: syms,
		n: nbits,
		t: nstate
	}];
};
var rhu = function(dat, bt) {
	var i = 0, wc = -1;
	var buf = new u8(292), hb = dat[bt];
	var hw = buf.subarray(0, 256);
	var rc = buf.subarray(256, 268);
	var ri = new u16(buf.buffer, 268);
	if (hb < 128) {
		var _a = rfse(dat, bt + 1, 6), ebt = _a[0], fdt = _a[1];
		bt += hb;
		var epos = ebt << 3;
		var lb = dat[bt];
		if (!lb) err(0);
		var st1 = 0, st2 = 0, btr1 = fdt.b, btr2 = btr1;
		var fpos = (++bt << 3) - 8 + msb(lb);
		for (;;) {
			fpos -= btr1;
			if (fpos < epos) break;
			var cbt = fpos >> 3;
			st1 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr1) - 1;
			hw[++wc] = fdt.s[st1];
			fpos -= btr2;
			if (fpos < epos) break;
			cbt = fpos >> 3;
			st2 += (dat[cbt] | dat[cbt + 1] << 8) >> (fpos & 7) & (1 << btr2) - 1;
			hw[++wc] = fdt.s[st2];
			btr1 = fdt.n[st1];
			st1 = fdt.t[st1];
			btr2 = fdt.n[st2];
			st2 = fdt.t[st2];
		}
		if (++wc > 255) err(0);
	} else {
		wc = hb - 127;
		for (; i < wc; i += 2) {
			var byte = dat[++bt];
			hw[i] = byte >> 4;
			hw[i + 1] = byte & 15;
		}
		++bt;
	}
	var wes = 0;
	for (i = 0; i < wc; ++i) {
		var wt = hw[i];
		if (wt > 11) err(0);
		wes += wt && 1 << wt - 1;
	}
	var mb = msb(wes) + 1;
	var ts = 1 << mb;
	var rem = ts - wes;
	if (rem & rem - 1) err(0);
	hw[wc++] = msb(rem) + 1;
	for (i = 0; i < wc; ++i) {
		var wt = hw[i];
		++rc[hw[i] = wt && mb + 1 - wt];
	}
	var hbuf = new u8(ts << 1);
	var syms = hbuf.subarray(0, ts), nb = hbuf.subarray(ts);
	ri[mb] = 0;
	for (i = mb; i > 0; --i) {
		var pv = ri[i];
		fill(nb, i, pv, ri[i - 1] = pv + rc[i] * (1 << mb - i));
	}
	if (ri[0] != ts) err(0);
	for (i = 0; i < wc; ++i) {
		var bits = hw[i];
		if (bits) {
			var code = ri[bits];
			fill(syms, i, code, ri[bits] = code + (1 << mb - bits));
		}
	}
	return [bt, {
		n: nb,
		b: mb,
		s: syms
	}];
};
var dllt = (/*#__PURE__*/ rfse(/*#__PURE__*/ new u8([
	81,
	16,
	99,
	140,
	49,
	198,
	24,
	99,
	12,
	33,
	196,
	24,
	99,
	102,
	102,
	134,
	70,
	146,
	4
]), 0, 6))[1];
var dmlt = (/*#__PURE__*/ rfse(/*#__PURE__*/ new u8([
	33,
	20,
	196,
	24,
	99,
	140,
	33,
	132,
	16,
	66,
	8,
	33,
	132,
	16,
	66,
	8,
	33,
	68,
	68,
	68,
	68,
	68,
	68,
	68,
	68,
	36,
	9
]), 0, 6))[1];
var doct = (/*#__PURE__ */ rfse(/*#__PURE__*/ new u8([
	32,
	132,
	16,
	66,
	102,
	70,
	68,
	68,
	68,
	68,
	36,
	73,
	2
]), 0, 5))[1];
var b2bl = function(b, s) {
	var len = b.length, bl = new i32(len);
	for (var i = 0; i < len; ++i) {
		bl[i] = s;
		s += 1 << b[i];
	}
	return bl;
};
var llb = /*#__PURE__ */ new u8((/*#__PURE__ */ new i32([
	0,
	0,
	0,
	0,
	16843009,
	50528770,
	0x8070604,
	0xc0b0a09,
	269422093
])).buffer, 0, 36);
var llbl = /*#__PURE__ */ b2bl(llb, 0);
var mlb = /*#__PURE__ */ new u8((/*#__PURE__ */ new i32([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	16843009,
	50528770,
	0x7050404,
	0xb0a0908,
	0xf0e0d0c,
	16
])).buffer, 0, 53);
var mlbl = /*#__PURE__ */ b2bl(mlb, 3);
var dhu = function(dat, out, hu) {
	var len = dat.length, ss = out.length, lb = dat[len - 1], msk = (1 << hu.b) - 1, eb = -hu.b;
	if (!lb) err(0);
	var st = 0, btr = hu.b, pos = (len << 3) - 8 + msb(lb) - btr, i = -1;
	for (; pos > eb && i < ss;) {
		var cbt = pos >> 3;
		var val = (dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (pos & 7);
		st = (st << btr | val) & msk;
		out[++i] = hu.s[st];
		pos -= btr = hu.n[st];
	}
	if (pos != eb || i + 1 != ss) err(0);
};
var dhu4 = function(dat, out, hu) {
	var bt = 6;
	var sz1 = out.length + 3 >> 2, sz2 = sz1 << 1, sz3 = sz1 + sz2;
	dhu(dat.subarray(bt, bt += dat[0] | dat[1] << 8), out.subarray(0, sz1), hu);
	dhu(dat.subarray(bt, bt += dat[2] | dat[3] << 8), out.subarray(sz1, sz2), hu);
	dhu(dat.subarray(bt, bt += dat[4] | dat[5] << 8), out.subarray(sz2, sz3), hu);
	dhu(dat.subarray(bt), out.subarray(sz3), hu);
};
var rzb = function(dat, st, out) {
	var _a;
	var bt = st.b;
	var b0 = dat[bt], btype = b0 >> 1 & 3;
	st.l = b0 & 1;
	var sz = b0 >> 3 | dat[bt + 1] << 5 | dat[bt + 2] << 13;
	var ebt = (bt += 3) + sz;
	if (btype == 1) {
		if (bt >= dat.length) return;
		st.b = bt + 1;
		if (out) {
			fill(out, dat[bt], st.y, st.y += sz);
			return out;
		}
		return fill(new u8(sz), dat[bt]);
	}
	if (ebt > dat.length) return;
	if (btype == 0) {
		st.b = ebt;
		if (out) {
			out.set(dat.subarray(bt, ebt), st.y);
			st.y += sz;
			return out;
		}
		return slc(dat, bt, ebt);
	}
	if (btype == 2) {
		var b3 = dat[bt], lbt = b3 & 3, sf = b3 >> 2 & 3;
		var lss = b3 >> 4, lcs = 0, s4 = 0;
		if (lbt < 2) {
			if (sf & 1) lss |= dat[++bt] << 4 | (sf & 2 && dat[++bt] << 12);
			else lss = b3 >> 3;
		} else {
			s4 = sf;
			if (sf < 2) lss |= (dat[++bt] & 63) << 4, lcs = dat[bt] >> 6 | dat[++bt] << 2;
			else if (sf == 2) lss |= dat[++bt] << 4 | (dat[++bt] & 3) << 12, lcs = dat[bt] >> 2 | dat[++bt] << 6;
			else lss |= dat[++bt] << 4 | (dat[++bt] & 63) << 12, lcs = dat[bt] >> 6 | dat[++bt] << 2 | dat[++bt] << 10;
		}
		++bt;
		var buf = out ? out.subarray(st.y, st.y + st.m) : new u8(st.m);
		var spl = buf.length - lss;
		if (lbt == 0) buf.set(dat.subarray(bt, bt += lss), spl);
		else if (lbt == 1) fill(buf, dat[bt++], spl);
		else {
			var hu = st.h;
			if (lbt == 2) {
				var hud = rhu(dat, bt);
				lcs += bt - (bt = hud[0]);
				st.h = hu = hud[1];
			} else if (!hu) err(0);
			(s4 ? dhu4 : dhu)(dat.subarray(bt, bt += lcs), buf.subarray(spl), hu);
		}
		var ns = dat[bt++];
		if (ns) {
			if (ns == 255) ns = (dat[bt++] | dat[bt++] << 8) + 32512;
			else if (ns > 127) ns = ns - 128 << 8 | dat[bt++];
			var scm = dat[bt++];
			if (scm & 3) err(0);
			var dts = [
				dmlt,
				doct,
				dllt
			];
			for (var i = 2; i > -1; --i) {
				var md = scm >> (i << 1) + 2 & 3;
				if (md == 1) {
					var rbuf = new u8([
						0,
						0,
						dat[bt++]
					]);
					dts[i] = {
						s: rbuf.subarray(2, 3),
						n: rbuf.subarray(0, 1),
						t: new u16(rbuf.buffer, 0, 1),
						b: 0
					};
				} else if (md == 2) _a = rfse(dat, bt, 9 - (i & 1)), bt = _a[0], dts[i] = _a[1];
				else if (md == 3) {
					if (!st.t) err(0);
					dts[i] = st.t[i];
				}
			}
			var _b = st.t = dts, mlt = _b[0], oct = _b[1], llt = _b[2];
			var lb = dat[ebt - 1];
			if (!lb) err(0);
			var spos = (ebt << 3) - 8 + msb(lb) - llt.b, cbt = spos >> 3, oubt = 0;
			var lst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << llt.b) - 1;
			cbt = (spos -= oct.b) >> 3;
			var ost = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << oct.b) - 1;
			cbt = (spos -= mlt.b) >> 3;
			var mst = (dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mlt.b) - 1;
			for (++ns; --ns;) {
				var llc = llt.s[lst];
				var lbtr = llt.n[lst];
				var mlc = mlt.s[mst];
				var mbtr = mlt.n[mst];
				var ofc = oct.s[ost];
				var obtr = oct.n[ost];
				cbt = (spos -= ofc) >> 3;
				var ofp = 1 << ofc;
				var off = ofp + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16 | dat[cbt + 3] << 24) >>> (spos & 7) & ofp - 1);
				cbt = (spos -= mlb[mlc]) >> 3;
				var ml = mlbl[mlc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << mlb[mlc]) - 1);
				cbt = (spos -= llb[llc]) >> 3;
				var ll = llbl[llc] + ((dat[cbt] | dat[cbt + 1] << 8 | dat[cbt + 2] << 16) >> (spos & 7) & (1 << llb[llc]) - 1);
				cbt = (spos -= lbtr) >> 3;
				lst = llt.t[lst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << lbtr) - 1);
				cbt = (spos -= mbtr) >> 3;
				mst = mlt.t[mst] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << mbtr) - 1);
				cbt = (spos -= obtr) >> 3;
				ost = oct.t[ost] + ((dat[cbt] | dat[cbt + 1] << 8) >> (spos & 7) & (1 << obtr) - 1);
				if (off > 3) {
					st.o[2] = st.o[1];
					st.o[1] = st.o[0];
					st.o[0] = off -= 3;
				} else {
					var idx = off - (ll != 0);
					if (idx) {
						off = idx == 3 ? st.o[0] - 1 : st.o[idx];
						if (idx > 1) st.o[2] = st.o[1];
						st.o[1] = st.o[0];
						st.o[0] = off;
					} else off = st.o[0];
				}
				for (var i = 0; i < ll; ++i) buf[oubt + i] = buf[spl + i];
				oubt += ll, spl += ll;
				var stin = oubt - off;
				if (stin < 0) {
					var len = -stin;
					var bs = st.e + stin;
					if (len > ml) len = ml;
					for (var i = 0; i < len; ++i) buf[oubt + i] = st.w[bs + i];
					oubt += len, ml -= len, stin = 0;
				}
				for (var i = 0; i < ml; ++i) buf[oubt + i] = buf[stin + i];
				oubt += ml;
			}
			if (oubt != spl) while (spl < buf.length) buf[oubt++] = buf[spl++];
			else oubt = buf.length;
			if (out) st.y += oubt;
			else buf = slc(buf, 0, oubt);
		} else if (out) {
			st.y += lss;
			if (spl) for (var i = 0; i < lss; ++i) buf[i] = buf[spl + i];
		} else if (spl) buf = slc(buf, spl);
		st.b = ebt;
		return buf;
	}
	err(2);
};
var cct = function(bufs, ol) {
	if (bufs.length == 1) return bufs[0];
	var buf = new u8(ol);
	for (var i = 0, b = 0; i < bufs.length; ++i) {
		var chk = bufs[i];
		buf.set(chk, b);
		b += chk.length;
	}
	return buf;
};
/**
* Decompresses Zstandard data
* @param dat The input data
* @param buf The output buffer. If unspecified, the function will allocate
*            exactly enough memory to fit the decompressed data. If your
*            data has multiple frames and you know the output size, specifying
*            it will yield better performance.
* @returns The decompressed data
*/
function decompress(dat, buf) {
	var bufs = [], nb = +!buf;
	var bt = 0, ol = 0;
	for (; dat.length;) {
		var st = rzfh(dat, nb || buf);
		if (typeof st == "object") {
			if (nb) {
				buf = null;
				if (st.w.length == st.u) {
					bufs.push(buf = st.w);
					ol += st.u;
				}
			} else {
				bufs.push(buf);
				st.e = 0;
			}
			for (; !st.l;) {
				var blk = rzb(dat, st, buf);
				if (!blk) err(5);
				if (buf) st.e = st.y;
				else {
					bufs.push(blk);
					ol += blk.length;
					cpw(st.w, 0, blk.length);
					st.w.set(blk, st.w.length - blk.length);
				}
			}
			bt = st.b + st.c * 4;
		} else bt = st;
		dat = dat.subarray(bt);
	}
	return cct(bufs, ol);
}
// ../../packages/local-scanner/dist/codex-scanner.js
function tableExists(db, tableName) {
	return db.prepare("SELECT 1 AS ok FROM sqlite_master WHERE type = 'table' AND name = ?").get(tableName)?.ok === 1;
}
function getTableColumns(db, tableName) {
	const rows = db.prepare(`PRAGMA table_info(${tableName})`).all();
	const cols = /* @__PURE__ */ new Set();
	for (const r of rows) if (typeof r.name === "string") cols.add(r.name);
	return cols;
}
function recordDate(ms, state) {
	if (ms === null) return;
	if (state.minMs === null || ms < state.minMs) state.minMs = ms;
	if (state.maxMs === null || ms > state.maxMs) state.maxMs = ms;
	state.days.add(toUtcDayKey(ms));
}
function scanStateDb(codexDir, dateState, warnings) {
	const metrics = {
		available: false,
		threadsCount: 0,
		archivedThreadsCount: 0,
		totalTokensUsedColumn: 0,
		spawnEdgesCount: 0,
		dynamicToolsCount: 0,
		bySource: {},
		byModelProvider: {},
		byModel: {},
		byReasoningEffort: {}
	};
	const dbPath = path.join(codexDir, "state_5.sqlite");
	if (!fs.existsSync(dbPath)) return metrics;
	let db = null;
	try {
		db = openSqliteReadOnlySafe(dbPath);
		metrics.available = true;
		if (tableExists(db, "threads")) {
			const cols = getTableColumns(db, "threads");
			const selectCols = [
				cols.has("created_at") ? "created_at" : "NULL AS created_at",
				cols.has("updated_at") ? "updated_at" : "NULL AS updated_at",
				cols.has("source") ? "source" : "NULL AS source",
				cols.has("model_provider") ? "model_provider" : "NULL AS model_provider",
				cols.has("model") ? "model" : "NULL AS model",
				cols.has("reasoning_effort") ? "reasoning_effort" : "NULL AS reasoning_effort",
				cols.has("tokens_used") ? "tokens_used" : "0 AS tokens_used",
				cols.has("archived") ? "archived" : "0 AS archived"
			];
			const rows = db.prepare(`SELECT ${selectCols.join(", ")} FROM threads`).all();
			for (const row of rows) {
				metrics.threadsCount += 1;
				if (row.archived === 1 || row.archived === true) metrics.archivedThreadsCount += 1;
				metrics.totalTokensUsedColumn += nonNegativeInt(row.tokens_used);
				incrementCounter(metrics.bySource, sanitizeEnumLabel(row.source));
				incrementCounter(metrics.byModelProvider, sanitizeModelProvider(row.model_provider));
				const cleanModel = sanitizeModelName(row.model);
				if (cleanModel) incrementCounter(metrics.byModel, cleanModel);
				if (typeof row.reasoning_effort === "string" && row.reasoning_effort.trim()) incrementCounter(metrics.byReasoningEffort, sanitizeEnumLabel(row.reasoning_effort));
				recordDate(normalizeTimestampMs(row.created_at), dateState);
				recordDate(normalizeTimestampMs(row.updated_at), dateState);
			}
		}
		if (tableExists(db, "thread_spawn_edges")) metrics.spawnEdgesCount = nonNegativeInt(db.prepare("SELECT COUNT(*) AS n FROM thread_spawn_edges").get()?.n);
		if (tableExists(db, "thread_dynamic_tools")) metrics.dynamicToolsCount = nonNegativeInt(db.prepare("SELECT COUNT(*) AS n FROM thread_dynamic_tools").get()?.n);
	} catch {
		warnings.push("codex:state_5.sqlite_unreadable");
	} finally {
		try {
			db?.close();
		} catch {}
	}
	metrics.bySource = sortRecordByValueDesc(metrics.bySource);
	metrics.byModelProvider = sortRecordByValueDesc(metrics.byModelProvider);
	metrics.byModel = sortRecordByValueDesc(metrics.byModel);
	metrics.byReasoningEffort = sortRecordByValueDesc(metrics.byReasoningEffort);
	return metrics;
}
function scanCatalogDb(codexDir, overallDateState, nowMs, warnings) {
	const catalogDateState = {
		minMs: null,
		maxMs: null,
		days: /* @__PURE__ */ new Set()
	};
	const metrics = {
		available: false,
		catalogThreadsCount: 0,
		localCatalogThreadsCount: 0,
		cloudChatgptThreadsCount: 0,
		byHostKind: {},
		bySourceKind: {},
		automationsCount: 0,
		automationRunsCount: 0,
		dateRange: buildDateRangeMetrics(null, null, catalogDateState.days, nowMs)
	};
	const dbPath = path.join(codexDir, "sqlite", "codex.db");
	if (!fs.existsSync(dbPath)) return metrics;
	let db = null;
	try {
		db = openSqliteReadOnlySafe(dbPath);
		metrics.available = true;
		if (tableExists(db, "local_thread_catalog")) {
			const query = tableExists(db, "local_thread_catalog_hosts") ? `SELECT c.source_created_at, c.source_updated_at, c.source_kind, h.host_kind
           FROM local_thread_catalog c
           LEFT JOIN local_thread_catalog_hosts h ON c.host_id = h.host_id` : `SELECT source_created_at, source_updated_at, source_kind, NULL AS host_kind
           FROM local_thread_catalog`;
			const rows = db.prepare(query).all();
			for (const row of rows) {
				metrics.catalogThreadsCount += 1;
				const cleanHostKind = sanitizeEnumLabel(row.host_kind);
				incrementCounter(metrics.bySourceKind, sanitizeEnumLabel(row.source_kind));
				incrementCounter(metrics.byHostKind, cleanHostKind);
				if (cleanHostKind.toLowerCase() === "chatgpt") metrics.cloudChatgptThreadsCount += 1;
				else metrics.localCatalogThreadsCount += 1;
				const cMs = normalizeTimestampMs(row.source_created_at);
				const uMs = normalizeTimestampMs(row.source_updated_at);
				recordDate(cMs, catalogDateState);
				recordDate(uMs, catalogDateState);
				recordDate(cMs, overallDateState);
				recordDate(uMs, overallDateState);
			}
		}
		if (tableExists(db, "automations")) metrics.automationsCount = nonNegativeInt(db.prepare("SELECT COUNT(*) AS n FROM automations").get()?.n);
		if (tableExists(db, "automation_runs")) metrics.automationRunsCount = nonNegativeInt(db.prepare("SELECT COUNT(*) AS n FROM automation_runs").get()?.n);
	} catch {
		warnings.push("codex:sqlite/codex.db_unreadable");
	} finally {
		try {
			db?.close();
		} catch {}
	}
	metrics.byHostKind = sortRecordByValueDesc(metrics.byHostKind);
	metrics.bySourceKind = sortRecordByValueDesc(metrics.bySourceKind);
	metrics.dateRange = buildDateRangeMetrics(catalogDateState.minMs, catalogDateState.maxMs, catalogDateState.days, nowMs);
	return metrics;
}
function scanHistoryDb(codexDir, warnings) {
	const metrics = {
		available: false,
		itemsByType: {},
		turnsByStatus: {},
		totalTurns: 0,
		meanTurnDurationMs: null,
		medianTurnDurationMs: null
	};
	const dbPath = path.join(codexDir, "thread_history_1.sqlite");
	if (!fs.existsSync(dbPath)) return metrics;
	let db = null;
	try {
		db = openSqliteReadOnlySafe(dbPath);
		metrics.available = true;
		if (tableExists(db, "thread_items")) {
			const rows = db.prepare("SELECT item_type, COUNT(*) AS n FROM thread_items GROUP BY item_type").all();
			for (const r of rows) incrementCounter(metrics.itemsByType, sanitizeEnumLabel(r.item_type), nonNegativeInt(r.n));
		}
		if (tableExists(db, "thread_turns")) {
			const statusRows = db.prepare("SELECT status, COUNT(*) AS n FROM thread_turns GROUP BY status").all();
			for (const r of statusRows) {
				const count = nonNegativeInt(r.n);
				metrics.totalTurns += count;
				incrementCounter(metrics.turnsByStatus, sanitizeEnumLabel(r.status), count);
			}
			const durRows = db.prepare("SELECT duration_ms FROM thread_turns WHERE duration_ms IS NOT NULL AND duration_ms >= 0").all();
			const durations = [];
			let sum = 0;
			for (const r of durRows) if (typeof r.duration_ms === "number" && Number.isFinite(r.duration_ms) && r.duration_ms >= 0) {
				durations.push(r.duration_ms);
				sum += r.duration_ms;
			}
			if (durations.length > 0) {
				metrics.meanTurnDurationMs = Math.round(sum / durations.length);
				metrics.medianTurnDurationMs = computeMedian(durations);
			}
		}
	} catch {
		warnings.push("codex:thread_history_1.sqlite_unreadable");
	} finally {
		try {
			db?.close();
		} catch {}
	}
	metrics.itemsByType = sortRecordByValueDesc(metrics.itemsByType);
	metrics.turnsByStatus = sortRecordByValueDesc(metrics.turnsByStatus);
	return metrics;
}
function scanConfigToml(codexDir, warnings) {
	const metrics = {
		available: false,
		mcpServersConfigured: 0,
		pluginsConfigured: 0
	};
	const configPath = path.join(codexDir, "config.toml");
	if (!fs.existsSync(configPath)) return metrics;
	try {
		metrics.available = true;
		const raw = fs.readFileSync(configPath, "utf8");
		const mcpSections = /* @__PURE__ */ new Set();
		const pluginSections = /* @__PURE__ */ new Set();
		const mcpHeaderRe = /^\s*\[\s*mcp_servers\.([^\s.\]]+|"[^"]+"|'[^']+')/;
		const pluginHeaderRe = /^\s*\[\s*plugins\.([^\s.\]]+|"[^"]+"|'[^']+')/;
		for (const line of raw.split(/\r?\n/)) {
			const mMcp = mcpHeaderRe.exec(line);
			if (mMcp?.[1]) {
				mcpSections.add(mMcp[1]);
				continue;
			}
			const mPlug = pluginHeaderRe.exec(line);
			if (mPlug?.[1]) pluginSections.add(mPlug[1]);
		}
		metrics.mcpServersConfigured = mcpSections.size;
		metrics.pluginsConfigured = pluginSections.size;
	} catch {
		warnings.push("codex:config.toml_unreadable");
	}
	return metrics;
}
function extractUsageObject(obj) {
	if (!obj || typeof obj !== "object") return null;
	const rec = obj;
	const input = nonNegativeInt(rec.input_tokens);
	const cached = nonNegativeInt(rec.cached_input_tokens);
	const cacheCreate = nonNegativeInt(rec.cache_write_input_tokens);
	const output = nonNegativeInt(rec.output_tokens);
	const reasoning = nonNegativeInt(rec.reasoning_output_tokens);
	const total = nonNegativeInt(rec.total_tokens);
	if (input === 0 && cached === 0 && output === 0 && reasoning === 0 && total === 0) return null;
	return {
		inputTokens: input,
		cachedInputTokens: cached,
		cacheCreationInputTokens: cacheCreate,
		outputTokens: output,
		reasoningOutputTokens: reasoning,
		totalTokens: total
	};
}
function processCodexSessionLine(line, acc, sessionsMetrics, dateState, mcpServerFingerprints) {
	if (!line || !line.trim()) return;
	if (!(line.includes("token_usage_record") || line.includes("token_count") || line.includes("turn_context") || line.includes("custom_tool_call") || line.includes("mcp_tool_call") || line.includes("function_call"))) {
		if (!acc.hasValidEvent && line.includes("\"type\"")) try {
			const probe = JSON.parse(line);
			if (probe && typeof probe === "object" && typeof probe.type === "string" && probe.type.length > 0) {
				acc.hasValidEvent = true;
				recordDate(normalizeTimestampMs(probe.timestamp), dateState);
			}
		} catch {}
		return;
	}
	let parsed;
	try {
		parsed = JSON.parse(line);
	} catch {
		return;
	}
	if (parsed && typeof parsed === "object" && typeof parsed.type === "string" && parsed.type.length > 0) acc.hasValidEvent = true;
	recordDate(normalizeTimestampMs(parsed.timestamp), dateState);
	const eventType = parsed.type;
	const payload = parsed.payload && typeof parsed.payload === "object" ? parsed.payload : null;
	if (eventType === "token_usage_record" && payload) {
		const usage = extractUsageObject(payload.usage);
		if (usage) {
			acc.sawTokenUsageRecord = true;
			addTokens(acc.directTokens, usage);
		}
		return;
	}
	if (eventType === "event_msg" && payload && payload.type === "token_count") {
		const info = payload.info && typeof payload.info === "object" ? payload.info : null;
		if (info) {
			const cum = extractUsageObject(info.total_token_usage);
			if (cum) {
				acc.sawFallbackCumulative = true;
				const cand = createEmptyTokens();
				addTokens(cand, cum);
				if (!acc.fallbackCumulativeTokens || cand.totalTokens >= acc.fallbackCumulativeTokens.totalTokens) acc.fallbackCumulativeTokens = cand;
			} else {
				const last = extractUsageObject(info.last_token_usage);
				if (last) addTokens(acc.fallbackDeltaTokens, last);
			}
		}
		return;
	}
	if (eventType === "turn_context" && payload) {
		const model = sanitizeModelName(payload.model);
		if (model) incrementCounter(sessionsMetrics.modelsObserved, model);
		return;
	}
	if (eventType === "response_item" && payload && (payload.type === "custom_tool_call" || payload.type === "function_call" || payload.type === "mcp_tool_call")) {
		const toolInfo = payload.type === "mcp_tool_call" ? sanitizeToolName(typeof payload.name === "string" && !payload.name.toLowerCase().startsWith("mcp") ? `mcp__${payload.name}` : payload.name) : sanitizeToolName(payload.name);
		if (toolInfo) {
			sessionsMetrics.totalToolCalls += 1;
			incrementCounter(sessionsMetrics.toolCallsByName, toolInfo.displayName);
			if (toolInfo.category === "mcp") {
				sessionsMetrics.mcpToolCalls += 1;
				if (toolInfo.mcpServerFingerprint) mcpServerFingerprints.add(toolInfo.mcpServerFingerprint);
			}
		}
	}
}
function collectCodexSessionFiles(dir, out) {
	if (!fs.existsSync(dir)) return;
	let entries;
	try {
		entries = fs.readdirSync(dir, { withFileTypes: true });
	} catch {
		return;
	}
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) collectCodexSessionFiles(fullPath, out);
		else if (entry.isFile() && (entry.name.endsWith(".jsonl") || entry.name.endsWith(".jsonl.zst"))) try {
			const st = fs.statSync(fullPath);
			out.push({
				fullPath,
				size: st.size,
				mtimeMs: st.mtimeMs
			});
		} catch {}
	}
}
async function scanCodexSessions(codexDir, ctx, dateState, mcpServerFingerprints, warnings) {
	const metrics = {
		filesScanned: 0,
		zstdFilesScanned: 0,
		jsonlFilesScanned: 0,
		bytesScanned: 0,
		tokens: createEmptyTokens(),
		modelsObserved: {},
		toolCallsByName: {},
		totalToolCalls: 0,
		mcpToolCalls: 0,
		distinctMcpServers: 0
	};
	const sessionsDir = path.join(codexDir, "sessions");
	if (!fs.existsSync(sessionsDir)) return metrics;
	const files = [];
	collectCodexSessionFiles(sessionsDir, files);
	files.sort((a, b) => b.mtimeMs - a.mtimeMs);
	for (const file of files) {
		if (file.size === 0) continue;
		if (ctx.sinceMs !== null && file.mtimeMs < ctx.sinceMs) continue;
		if (ctx.maxBytes !== null && metrics.bytesScanned >= ctx.maxBytes) break;
		const acc = {
			hasValidEvent: false,
			sawTokenUsageRecord: false,
			directTokens: createEmptyTokens(),
			fallbackCumulativeTokens: null,
			fallbackDeltaTokens: createEmptyTokens(),
			sawFallbackCumulative: false
		};
		try {
			if (file.fullPath.endsWith(".jsonl.zst")) {
				const compressed = await fs.promises.readFile(file.fullPath);
				metrics.bytesScanned += compressed.byteLength;
				const decompressedBytes = decompress(new Uint8Array(compressed.buffer, compressed.byteOffset, compressed.byteLength));
				const text = Buffer.from(decompressedBytes.buffer, decompressedBytes.byteOffset, decompressedBytes.byteLength).toString("utf8");
				for (const line of text.split(/\r?\n/)) processCodexSessionLine(line, acc, metrics, dateState, mcpServerFingerprints);
				if (acc.hasValidEvent) {
					metrics.zstdFilesScanned += 1;
					metrics.filesScanned += 1;
				}
			} else {
				metrics.bytesScanned += file.size;
				const stream = fs.createReadStream(file.fullPath, { encoding: "utf8" });
				const rl = readline.createInterface({
					input: stream,
					crlfDelay: 1e400
				});
				for await (const line of rl) processCodexSessionLine(line, acc, metrics, dateState, mcpServerFingerprints);
				if (acc.hasValidEvent) {
					metrics.jsonlFilesScanned += 1;
					metrics.filesScanned += 1;
				}
			}
			if (acc.sawTokenUsageRecord) addTokens(metrics.tokens, acc.directTokens);
			else if (acc.sawFallbackCumulative && acc.fallbackCumulativeTokens) addTokens(metrics.tokens, acc.fallbackCumulativeTokens);
			else addTokens(metrics.tokens, acc.fallbackDeltaTokens);
		} catch {
			warnings.push("codex:session_file_unreadable");
		}
	}
	metrics.modelsObserved = sortRecordByValueDesc(metrics.modelsObserved);
	metrics.toolCallsByName = sortRecordByValueDesc(metrics.toolCallsByName);
	metrics.distinctMcpServers = mcpServerFingerprints.size;
	return metrics;
}
async function scanCodex(ctx) {
	const codexDir = ctx.codexDir ?? path.join(ctx.homeDir, ".codex");
	const dateState = {
		minMs: null,
		maxMs: null,
		days: /* @__PURE__ */ new Set()
	};
	const mcpServerFingerprints = /* @__PURE__ */ new Set();
	const warnings = [];
	if (!fs.existsSync(codexDir)) return {
		metrics: {
			detected: false,
			stateDb: {
				available: false,
				threadsCount: 0,
				archivedThreadsCount: 0,
				totalTokensUsedColumn: 0,
				spawnEdgesCount: 0,
				dynamicToolsCount: 0,
				bySource: {},
				byModelProvider: {},
				byModel: {},
				byReasoningEffort: {}
			},
			catalogDb: {
				available: false,
				catalogThreadsCount: 0,
				localCatalogThreadsCount: 0,
				cloudChatgptThreadsCount: 0,
				byHostKind: {},
				bySourceKind: {},
				automationsCount: 0,
				automationRunsCount: 0,
				dateRange: buildDateRangeMetrics(null, null, /* @__PURE__ */ new Set(), ctx.nowMs)
			},
			historyDb: {
				available: false,
				itemsByType: {},
				turnsByStatus: {},
				totalTurns: 0,
				meanTurnDurationMs: null,
				medianTurnDurationMs: null
			},
			sessions: {
				filesScanned: 0,
				zstdFilesScanned: 0,
				jsonlFilesScanned: 0,
				bytesScanned: 0,
				tokens: createEmptyTokens(),
				modelsObserved: {},
				toolCallsByName: {},
				totalToolCalls: 0,
				mcpToolCalls: 0,
				distinctMcpServers: 0
			},
			config: {
				available: false,
				mcpServersConfigured: 0,
				pluginsConfigured: 0
			},
			dateRange: buildDateRangeMetrics(null, null, /* @__PURE__ */ new Set(), ctx.nowMs),
			warnings
		},
		activeDays: dateState.days,
		minTimestampMs: null,
		maxTimestampMs: null,
		mcpServerFingerprints
	};
	const stateDb = scanStateDb(codexDir, dateState, warnings);
	const catalogDb = scanCatalogDb(codexDir, dateState, ctx.nowMs, warnings);
	const historyDb = scanHistoryDb(codexDir, warnings);
	const config = scanConfigToml(codexDir, warnings);
	const sessions = await scanCodexSessions(codexDir, ctx, dateState, mcpServerFingerprints, warnings);
	return {
		metrics: {
			detected: stateDb.available || catalogDb.available || historyDb.available || config.available || sessions.filesScanned > 0,
			stateDb,
			catalogDb,
			historyDb,
			sessions,
			config,
			dateRange: buildDateRangeMetrics(dateState.minMs, dateState.maxMs, dateState.days, ctx.nowMs),
			warnings
		},
		activeDays: dateState.days,
		minTimestampMs: dateState.minMs,
		maxTimestampMs: dateState.maxMs,
		mcpServerFingerprints
	};
}
// ../../packages/local-scanner/dist/git-projects-scanner.js
const DEFAULT_CODE_DIRS = [
	"Code",
	"Projects",
	"projects",
	"Dev",
	"dev",
	"workspace",
	"src"
];
const IGNORED_DIRS = /* @__PURE__ */ new Set([
	"node_modules",
	".git",
	"Library",
	"Applications",
	"dist",
	"build",
	"out",
	"target",
	"vendor",
	"venv",
	"__pycache__",
	"Pods",
	"DerivedData",
	"coverage"
]);
const MAX_DEPTH = 3;
const MAX_DIRS_VISITED = 5e3;
const MAX_REPOS = 1e3;
const MAX_GIT_CONFIG_BYTES = 65536;
function safeLstat(targetPath) {
	try {
		return fs.lstatSync(targetPath);
	} catch {
		return null;
	}
}
function isRealDirectory(targetPath) {
	const stat = safeLstat(targetPath);
	if (!stat || stat.isSymbolicLink() || !stat.isDirectory()) return null;
	return stat;
}
function isRealFile(targetPath) {
	const stat = safeLstat(targetPath);
	return Boolean(stat && !stat.isSymbolicLink() && stat.isFile());
}
function inodeKey(stat) {
	return `${stat.dev}:${stat.ino}`;
}
function readSmallFileUtf8(filePath, maxBytes) {
	let fd = null;
	try {
		const stat = safeLstat(filePath);
		if (!stat || stat.isSymbolicLink() || !stat.isFile()) return null;
		const toRead = Math.min(stat.size, maxBytes);
		if (toRead <= 0) return "";
		fd = fs.openSync(filePath, "r");
		const buffer = Buffer.allocUnsafe(toRead);
		const bytesRead = fs.readSync(fd, buffer, 0, toRead, 0);
		return buffer.subarray(0, bytesRead).toString("utf8");
	} catch {
		return null;
	} finally {
		if (fd !== null) try {
			fs.closeSync(fd);
		} catch {}
	}
}
/**
* Classifies a Git remote URL into a broad host family strictly in memory.
* The raw URL, hostname, organization, and repository name are NEVER returned or stored.
*/
function classifyGitRemoteUrl(rawUrl) {
	const trimmed = rawUrl.trim();
	if (!trimmed) return "other";
	let host = "";
	if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) try {
		host = new URL(trimmed).hostname.toLowerCase();
	} catch {
		host = (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/(?:[^@/\s]+@)?([^:/\s]+)/.exec(trimmed)?.[1] ?? "").toLowerCase();
	}
	else {
		const scpMatch = /^(?:[^@/\s]+@)?([A-Za-z0-9.-]+):/.exec(trimmed);
		if (scpMatch?.[1]) host = scpMatch[1].toLowerCase();
	}
	if (!host) return "other";
	if (host === "github.com" || host.endsWith(".github.com") || host.includes("github")) return "github";
	if (host === "gitlab.com" || host.endsWith(".gitlab.com") || host.includes("gitlab")) return "gitlab";
	return "other";
}
function classifyRepoFromGitConfig(gitConfigPath) {
	const content = readSmallFileUtf8(gitConfigPath, MAX_GIT_CONFIG_BYTES);
	if (!content) return "localOnly";
	let currentRemoteName = null;
	let originHost = null;
	let firstHost = null;
	const lines = content.split(/\r?\n/);
	for (const rawLine of lines) {
		const line = rawLine.trim();
		if (!line || line.startsWith("#") || line.startsWith(";")) continue;
		if (line.startsWith("[")) {
			currentRemoteName = /^\[remote\s+"([^"]+)"\]$/i.exec(line)?.[1] ?? null;
			continue;
		}
		if (currentRemoteName !== null) {
			const urlMatch = /^url\s*=\s*(.+)$/i.exec(line);
			if (urlMatch?.[1]) {
				const hostKind = classifyGitRemoteUrl(urlMatch[1]);
				if (firstHost === null) firstHost = hostKind;
				if (currentRemoteName === "origin" && originHost === null) originHost = hostKind;
			}
		}
	}
	return originHost ?? firstHost ?? "localOnly";
}
function isGitRepositoryRoot(dirPath) {
	const gitDirPath = path.join(dirPath, ".git");
	if (!isRealDirectory(gitDirPath)) return false;
	return isRealFile(path.join(gitDirPath, "HEAD")) && isRealFile(path.join(gitDirPath, "config"));
}
function inspectRepositoryMarkers(repoDir, metrics, markerCounts) {
	const hostKind = classifyRepoFromGitConfig(path.join(repoDir, ".git", "config"));
	metrics.byHost[hostKind] += 1;
	const hasAgentsMd = isRealFile(path.join(repoDir, "AGENTS.md"));
	const hasClaudeMd = isRealFile(path.join(repoDir, "CLAUDE.md"));
	const hasMcpJson = isRealFile(path.join(repoDir, ".mcp.json")) || isRealFile(path.join(repoDir, "mcp.json"));
	const hasCursor = Boolean(isRealDirectory(path.join(repoDir, ".cursor"))) || isRealFile(path.join(repoDir, ".cursorrules"));
	const hasClaudeDir = Boolean(isRealDirectory(path.join(repoDir, ".claude")));
	const hasCodexDir = Boolean(isRealDirectory(path.join(repoDir, ".codex")));
	const hasSkillsDir = Boolean(isRealDirectory(path.join(repoDir, "skills"))) || Boolean(isRealDirectory(path.join(repoDir, ".claude", "skills"))) || Boolean(isRealDirectory(path.join(repoDir, ".codex", "skills")));
	const hasAgentsDir = Boolean(isRealDirectory(path.join(repoDir, ".claude", "agents"))) || Boolean(isRealDirectory(path.join(repoDir, "agents")));
	if (hasAgentsMd) incrementCounter(markerCounts, "AGENTS.md");
	if (hasClaudeMd) incrementCounter(markerCounts, "CLAUDE.md");
	if (hasMcpJson) incrementCounter(markerCounts, ".mcp.json");
	if (hasCursor) incrementCounter(markerCounts, ".cursor");
	if (hasClaudeDir) incrementCounter(markerCounts, ".claude");
	if (hasCodexDir) incrementCounter(markerCounts, ".codex");
	if (hasSkillsDir) incrementCounter(markerCounts, "skills");
	if (hasAgentsMd || hasClaudeMd || hasMcpJson || hasCursor || hasClaudeDir || hasCodexDir || hasSkillsDir) metrics.reposWithAiConfig += 1;
	if (hasMcpJson || isRealFile(path.join(repoDir, ".cursor", "mcp.json"))) metrics.reposWithMcpConfig += 1;
	if (hasSkillsDir || hasAgentsMd || hasAgentsDir) metrics.reposWithSkillsOrAgents += 1;
	if (Boolean(isRealDirectory(path.join(repoDir, ".github", "workflows"))) || isRealFile(path.join(repoDir, ".gitlab-ci.yml"))) metrics.reposWithCi += 1;
	if (Boolean(isRealDirectory(path.join(repoDir, "tests"))) || Boolean(isRealDirectory(path.join(repoDir, "test"))) || Boolean(isRealDirectory(path.join(repoDir, "__tests__")))) metrics.reposWithTests += 1;
}
function scanGitProjects(ctx) {
	const metrics = {
		detected: false,
		totalRepos: 0,
		byHost: {
			github: 0,
			gitlab: 0,
			other: 0,
			localOnly: 0
		},
		reposWithAiConfig: 0,
		reposWithMcpConfig: 0,
		reposWithSkillsOrAgents: 0,
		reposWithCi: 0,
		reposWithTests: 0,
		aiMarkerBreakdown: {},
		warnings: []
	};
	const markerCounts = {};
	const visitedDirInodes = /* @__PURE__ */ new Set();
	const visitedRepoInodes = /* @__PURE__ */ new Set();
	let dirsVisited = 0;
	let limitReached = false;
	const candidateRoots = ctx.codeDir ? [path.resolve(ctx.codeDir)] : DEFAULT_CODE_DIRS.map((name) => path.join(ctx.homeDir, name));
	const walk = (dirPath, depth) => {
		if (limitReached) return;
		if (dirsVisited >= MAX_DIRS_VISITED || metrics.totalRepos >= MAX_REPOS) {
			limitReached = true;
			return;
		}
		const stat = isRealDirectory(dirPath);
		if (!stat) return;
		const key = inodeKey(stat);
		if (visitedDirInodes.has(key)) return;
		visitedDirInodes.add(key);
		dirsVisited += 1;
		if (isGitRepositoryRoot(dirPath)) {
			if (!visitedRepoInodes.has(key)) {
				visitedRepoInodes.add(key);
				metrics.totalRepos += 1;
				inspectRepositoryMarkers(dirPath, metrics, markerCounts);
			}
			return;
		}
		if (depth >= MAX_DEPTH) return;
		let entries;
		try {
			entries = fs.readdirSync(dirPath, { withFileTypes: true });
		} catch {
			return;
		}
		for (const entry of entries) {
			if (limitReached) break;
			if (entry.isSymbolicLink() || !entry.isDirectory()) continue;
			const name = entry.name;
			if (name.startsWith(".") || IGNORED_DIRS.has(name)) continue;
			walk(path.join(dirPath, name), depth + 1);
		}
	};
	for (const root of candidateRoots) {
		if (limitReached) break;
		walk(root, 0);
	}
	if (limitReached) metrics.warnings.push("git_projects_scan_limit_reached");
	metrics.detected = metrics.totalRepos > 0;
	metrics.aiMarkerBreakdown = sortRecordByValueDesc(markerCounts);
	return metrics;
}
// ../../packages/local-scanner/dist/scoring.js
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
function logScalePoints(value, maxRef, maxPoints) {
	if (value <= 0 || maxRef <= 0) return 0;
	return clamp(Math.log10(value + 1) / Math.log10(maxRef + 1) * maxPoints, 0, maxPoints);
}
function round1(value) {
	return Math.round(value * 10) / 10;
}
function computePrototypeScore(codex, claude, summary) {
	const activeDaysPts = logScalePoints(summary.dateRange.activeDays, 60, 10);
	const tokensPts = logScalePoints(summary.tokens.totalTokens, 5e8, 8);
	const sessionsPts = logScalePoints(summary.totalSessions, 150, 4);
	const seniorityPts = logScalePoints(summary.dateRange.seniorityDays, 180, 3);
	const volumeScore = round1(clamp(activeDaysPts + tokensPts + sessionsPts + seniorityPts, 0, 25));
	const volumeAxis = {
		id: "volume_regularity",
		label: "Volume & régularité",
		score: volumeScore,
		maxScore: 25,
		explanation: summary.dateRange.activeDays === 0 ? "Aucune activité horodatée détectée sur les sources locales." : `${summary.dateRange.activeDays} jour(s) actif(s), ${summary.totalSessions} session(s) et ${summary.tokens.totalTokens.toLocaleString("fr-FR")} tokens traités sur ${summary.dateRange.seniorityDays} jour(s) d'ancienneté.`,
		signals: {
			activeDays: summary.dateRange.activeDays,
			totalTokens: summary.tokens.totalTokens,
			totalSessions: summary.totalSessions,
			seniorityDays: summary.dateRange.seniorityDays
		}
	};
	const toolVolumePts = logScalePoints(summary.totalToolCalls, 2500, 8);
	const toolDiversityPts = clamp(summary.distinctStandardTools / 10 * 7, 0, 7);
	const mcpCallsPts = logScalePoints(summary.mcpToolCalls, 100, 6);
	const mcpInfraBonus = (summary.configuredMcpServers > 0 ? 2 : 0) + (summary.distinctMcpServers >= 2 ? 1.5 : summary.distinctMcpServers === 1 ? 1 : 0) + (claude.globalConfig.mcpEverConnected ? .5 : 0);
	const toolsScore = round1(clamp(toolVolumePts + toolDiversityPts + mcpCallsPts + Math.min(4, mcpInfraBonus), 0, 25));
	const toolsAxis = {
		id: "tools_mcp",
		label: "Maîtrise des outils & MCP",
		score: toolsScore,
		maxScore: 25,
		explanation: summary.totalToolCalls === 0 ? "Aucun appel d'outil observé dans les sessions scannées." : `${summary.totalToolCalls.toLocaleString("fr-FR")} appel(s) d'outils (${summary.distinctStandardTools} outil(s) standard distinct(s)), ${summary.mcpToolCalls} appel(s) MCP et ${summary.configuredMcpServers} serveur(s) MCP configuré(s).`,
		signals: {
			totalToolCalls: summary.totalToolCalls,
			distinctStandardTools: summary.distinctStandardTools,
			mcpToolCalls: summary.mcpToolCalls,
			distinctMcpServers: summary.distinctMcpServers,
			configuredMcpServers: summary.configuredMcpServers,
			mcpEverConnected: claude.globalConfig.mcpEverConnected
		}
	};
	const subagentsTotal = summary.subagentSessions;
	const subagentVolumePts = logScalePoints(subagentsTotal, 200, 13);
	const delegationRatio = summary.mainSessions > 0 ? subagentsTotal / summary.mainSessions : subagentsTotal > 0 ? 1 : 0;
	const delegationRatioPts = clamp(delegationRatio / 2 * 7, 0, 7);
	const automationSignals = codex.catalogDb.automationsCount + codex.catalogDb.automationRunsCount + claude.localSetup.agentsCount + codex.stateDb.spawnEdgesCount;
	const automationPts = logScalePoints(automationSignals, 10, 5);
	const multiAgentScore = round1(clamp(subagentVolumePts + delegationRatioPts + automationPts, 0, 25));
	const multiAgentAxis = {
		id: "multi_agent",
		label: "Orchestration multi-agents",
		score: multiAgentScore,
		maxScore: 25,
		explanation: subagentsTotal === 0 && automationSignals === 0 ? "Usage principalement mono-agent observé (aucune session sous-agent ni automatisation détectée)." : `${subagentsTotal} session(s) sous-agent(s) (ratio ${round1(delegationRatio)} par session principale), ${claude.localSetup.agentsCount} définition(s) d'agent(s) et ${codex.catalogDb.automationsCount} automatisation(s).`,
		signals: {
			subagentSessions: subagentsTotal,
			mainSessions: summary.mainSessions,
			delegationRatio: round1(delegationRatio),
			codexSpawnEdges: codex.stateDb.spawnEdgesCount,
			codexAutomations: codex.catalogDb.automationsCount,
			claudeCustomAgents: claude.localSetup.agentsCount
		}
	};
	const cachePts = clamp(summary.cacheReadRatio / .85 * 8, 0, 8);
	const hasReasoning = summary.tokens.reasoningOutputTokens > 0 || Object.keys(codex.stateDb.byReasoningEffort).length > 0 || (codex.historyDb.itemsByType.reasoning ?? 0) > 0 || claude.thinkingBlocksCount > 0;
	const reasoningBonus = Math.max(clamp(summary.reasoningRatio * 10, 0, 2), claude.thinkingBlocksCount > 0 ? logScalePoints(claude.thinkingBlocksCount, 100, 2) : 0);
	const reasoningPts = hasReasoning ? 3 + reasoningBonus : 0;
	const multiModelPts = clamp(summary.distinctModelsCount / 4 * 3, 0, 3);
	const customAssetsCount = claude.localSetup.skillsCount + claude.localSetup.hooksCount + claude.localSetup.commandsCount + claude.localSetup.pluginsCount + codex.config.pluginsConfigured;
	const customAssetsDiversity = (claude.localSetup.skillsCount > 0 ? 1 : 0) + (claude.localSetup.hooksCount > 0 ? 1 : 0) + (claude.localSetup.commandsCount > 0 ? 1 : 0) + (claude.localSetup.pluginsCount + codex.config.pluginsConfigured > 0 ? 1 : 0);
	const setupPts = logScalePoints(customAssetsCount, 20, 6) + clamp(customAssetsDiversity / 4 * 3, 0, 3);
	const hygieneScore = round1(clamp(cachePts + reasoningPts + multiModelPts + setupPts, 0, 25));
	const hygieneAxis = {
		id: "ai_hygiene",
		label: "Hygiène & maturité IA",
		score: hygieneScore,
		maxScore: 25,
		explanation: `Taux de cache ${(summary.cacheReadRatio * 100).toFixed(1)} %, ${summary.distinctModelsCount} modèle(s) distinct(s), raisonnement ${hasReasoning ? "utilisé" : "non observé"}, et ${customAssetsCount} extension(s) locale(s) (skills/hooks/commands/plugins).`,
		signals: {
			cacheReadRatio: round1(summary.cacheReadRatio * 100),
			reasoningObserved: hasReasoning,
			claudeThinkingBlocks: claude.thinkingBlocksCount,
			distinctModelsCount: summary.distinctModelsCount,
			skillsCount: claude.localSetup.skillsCount,
			hooksCount: claude.localSetup.hooksCount,
			commandsCount: claude.localSetup.commandsCount,
			pluginsTotal: claude.localSetup.pluginsCount + codex.config.pluginsConfigured
		}
	};
	const totalScore = round1(clamp(volumeScore + toolsScore + multiAgentScore + hygieneScore, 0, 100));
	let level;
	if (totalScore >= 85) level = "Architecte IA";
	else if (totalScore >= 70) level = "Expert";
	else if (totalScore >= 50) level = "Avancé";
	else if (totalScore >= 25) level = "Praticien";
	else level = "Découverte";
	return {
		totalScore,
		maxScore: 100,
		level,
		disclaimer: "Score prototype indicatif calculé uniquement sur des métadonnées locales agrégées (non certificatif sans épreuve pratique supervisée GenGenAI).",
		axes: [
			volumeAxis,
			toolsAxis,
			multiAgentAxis,
			hygieneAxis
		]
	};
}
// ../../packages/local-scanner/dist/scanner.js
function minNullable(a, b) {
	if (a === null) return b;
	if (b === null) return a;
	return Math.min(a, b);
}
function maxNullable(a, b) {
	if (a === null) return b;
	if (b === null) return a;
	return Math.max(a, b);
}
async function scanLocalUsage(options = {}) {
	const startedAt = performance.now();
	const now = options.now ?? /* @__PURE__ */ new Date();
	const nowMs = now.getTime();
	const hasExplicitHome = typeof options.homeDir === "string" && options.homeDir.trim().length > 0;
	const homeDir = hasExplicitHome ? options.homeDir : os.homedir();
	const envCodexHome = !hasExplicitHome ? process.env.CODEX_HOME?.trim() : void 0;
	const envClaudeConfigDir = !hasExplicitHome ? process.env.CLAUDE_CONFIG_DIR?.trim() : void 0;
	const codexDir = envCodexHome ? path.resolve(envCodexHome) : void 0;
	const claudeDir = envClaudeConfigDir ? path.resolve(envClaudeConfigDir) : void 0;
	const sinceDays = typeof options.sinceDays === "number" && Number.isFinite(options.sinceDays) && options.sinceDays > 0 ? options.sinceDays : null;
	const sinceMs = sinceDays !== null ? nowMs - sinceDays * 864e5 : null;
	const maxBytes = typeof options.maxBytes === "number" && Number.isFinite(options.maxBytes) && options.maxBytes > 0 ? Math.trunc(options.maxBytes) : null;
	const fast = Boolean(options.fast);
	const [codexRes, claudeRes] = await Promise.all([scanCodex({
		homeDir,
		codexDir,
		sinceMs,
		maxBytes,
		nowMs
	}), scanClaudeCode({
		homeDir,
		claudeDir,
		fast,
		sinceDays,
		sinceMs,
		maxBytes,
		nowMs
	})]);
	const gitProjects = scanGitProjects({
		homeDir,
		codeDir: options.codeDir
	});
	const codex = codexRes.metrics;
	const claude = claudeRes.metrics;
	const sourcesDetected = [];
	if (codex.detected) sourcesDetected.push("codex");
	if (claude.detected) sourcesDetected.push("claudeCode");
	if (gitProjects.detected) sourcesDetected.push("gitProjects");
	const combinedTokens = createEmptyTokens();
	if (codex.sessions.tokens.totalTokens > 0) addTokens(combinedTokens, codex.sessions.tokens);
	else if (codex.stateDb.totalTokensUsedColumn > 0) addTokens(combinedTokens, { totalTokens: codex.stateDb.totalTokensUsedColumn });
	addTokens(combinedTokens, claude.tokens);
	const totalInputDenominator = Math.max(codex.sessions.tokens.inputTokens, codex.sessions.tokens.cachedInputTokens) + (claude.tokens.inputTokens + claude.tokens.cachedInputTokens + claude.tokens.cacheCreationInputTokens);
	const cacheReadRatio = totalInputDenominator > 0 ? Math.min(1, Math.round(combinedTokens.cachedInputTokens / totalInputDenominator * 1e4) / 1e4) : 0;
	const reasoningRatio = combinedTokens.outputTokens > 0 ? Math.round(combinedTokens.reasoningOutputTokens / combinedTokens.outputTokens * 1e4) / 1e4 : 0;
	const combinedDays = /* @__PURE__ */ new Set([...codexRes.activeDays, ...claudeRes.activeDays]);
	const combinedDateRange = buildDateRangeMetrics(minNullable(codexRes.minTimestampMs, claudeRes.minTimestampMs), maxNullable(codexRes.maxTimestampMs, claudeRes.maxTimestampMs), combinedDays, nowMs);
	const mainSessions = Math.max(codex.catalogDb.localCatalogThreadsCount, codex.stateDb.threadsCount, codex.sessions.filesScanned) + claude.mainSessionsCount;
	const subagentSessions = codex.stateDb.spawnEdgesCount + claude.subagentSessionsCount;
	const totalSessions = mainSessions + subagentSessions;
	const cloudChatgptThreadsCount = codex.catalogDb.cloudChatgptThreadsCount;
	const standardToolNames = /* @__PURE__ */ new Set();
	for (const name of Object.keys(codex.sessions.toolCallsByName)) if (name !== "mcp" && name !== "custom_tool") standardToolNames.add(name);
	for (const name of Object.keys(claude.toolCallsByName)) if (name !== "mcp" && name !== "custom_tool") standardToolNames.add(name);
	const codexHistoryMcp = codex.historyDb.itemsByType.mcpToolCall ?? 0;
	const mcpToolCalls = Math.max(codex.sessions.mcpToolCalls, codexHistoryMcp) + claude.mcpToolCalls;
	const totalToolCalls = Math.max(codex.sessions.totalToolCalls, (codex.historyDb.itemsByType.commandExecution ?? 0) + codexHistoryMcp + (codex.historyDb.itemsByType.webSearch ?? 0)) + claude.totalToolCalls;
	const combinedMcpServers = /* @__PURE__ */ new Set([...codexRes.mcpServerFingerprints, ...claudeRes.mcpServerFingerprints]);
	const modelsUsed = {};
	for (const [m, count] of Object.entries(codex.sessions.modelsObserved)) incrementCounter(modelsUsed, m, count);
	for (const [m, count] of Object.entries(codex.stateDb.byModel)) if (!(m in codex.sessions.modelsObserved)) incrementCounter(modelsUsed, m, count);
	for (const [m, count] of Object.entries(claude.modelsUsed)) incrementCounter(modelsUsed, m, count);
	const sortedModels = sortRecordByValueDesc(modelsUsed);
	const summary = {
		sourcesDetected,
		tokens: combinedTokens,
		cacheReadRatio,
		reasoningRatio,
		dateRange: combinedDateRange,
		totalSessions,
		mainSessions,
		subagentSessions,
		cloudChatgptThreadsCount,
		totalToolCalls,
		mcpToolCalls,
		distinctStandardTools: standardToolNames.size,
		distinctMcpServers: combinedMcpServers.size,
		configuredMcpServers: codex.config.mcpServersConfigured,
		modelsUsed: sortedModels,
		distinctModelsCount: Object.keys(sortedModels).filter((m) => m !== "unknown").length
	};
	const sources = {
		codex,
		claudeCode: claude,
		gitProjects
	};
	const prototypeScore = computePrototypeScore(codex, claude, summary);
	const integrityCheck = evaluateIntegrity({
		sources,
		summary,
		nowMs
	});
	const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
	return {
		schemaVersion: "0.1.0",
		scannedAt: now.toISOString(),
		durationMs,
		privacyGuarantee: PRIVACY_GUARANTEE,
		sources,
		summary,
		prototypeScore,
		integrityCheck
	};
}
// ../../packages/local-scanner/dist/cli.js
const VERSION = "0.1.0";
function printHelp() {
	const help = `gengen-scan v${VERSION} — Scanner local anti-bullshit (lecture seule, compteurs pseudonymisés)

Usage:
  gengen-scan [options]

Options:
  --home <dir>        Dossier racine à analyser (défaut : dossier utilisateur)
  --code-dir <dir>    Dossier explicite de projets Git locaux à scanner (lecture seule)
  --json              Affiche le rapport pseudonymisé au format JSON sur stdout
  --out <file>        Écrit le rapport JSON dans un fichier
  --fast              Mode rapide (limite le scan Claude Code à 512 Mo les plus récents)
  --since-days <N>    Limite le scan des sessions aux N derniers jours
  --max-bytes <N>     Plafonne le volume d'octets lus sur les fichiers de session
  -v, --version       Affiche la version
  -h, --help          Affiche cette aide

Garantie vie privée :
  Lit localement les fichiers sur votre poste (lecture seule, liste blanche stricte),
  n'émet que des compteurs pseudonymisés rattachés à votre fiche ; aucun texte de
  conversation, chemin personnel, nom de projet privé, URL Git ni secret n'est émis.
`;
	process.stdout.write(help);
}
function parsePositiveNumber(raw, flag) {
	if (!raw || !/^\d+(\.\d+)?$/.test(raw)) throw new Error(`Valeur numérique positive attendue pour ${flag}.`);
	const value = Number(raw);
	if (!Number.isFinite(value) || value <= 0) throw new Error(`Valeur numérique positive attendue pour ${flag}.`);
	return value;
}
function parseArgs(argv) {
	const args = {
		json: false,
		fast: false,
		help: false,
		version: false
	};
	for (let i = 0; i < argv.length; i += 1) {
		const token = argv[i];
		switch (token) {
			case "-h":
			case "--help":
				args.help = true;
				break;
			case "-v":
			case "--version":
				args.version = true;
				break;
			case "--json":
				args.json = true;
				break;
			case "--fast":
				args.fast = true;
				break;
			case "--home": {
				const next = argv[++i];
				if (!next) throw new Error("Chemin attendu après --home.");
				args.homeDir = path.resolve(next);
				break;
			}
			case "--code-dir": {
				const next = argv[++i];
				if (!next) throw new Error("Chemin attendu après --code-dir.");
				args.codeDir = path.resolve(next);
				break;
			}
			case "--out": {
				const next = argv[++i];
				if (!next) throw new Error("Chemin attendu après --out.");
				args.outPath = path.resolve(next);
				break;
			}
			case "--since-days":
				args.sinceDays = parsePositiveNumber(argv[++i], "--since-days");
				break;
			case "--max-bytes":
				args.maxBytes = Math.trunc(parsePositiveNumber(argv[++i], "--max-bytes"));
				break;
			default: throw new Error(`Option inconnue : ${token}`);
		}
	}
	return args;
}
async function main() {
	let cli;
	try {
		cli = parseArgs(process.argv.slice(2));
	} catch (err) {
		const message = err instanceof Error ? err.message : "Arguments invalides.";
		process.stderr.write(`Erreur : ${message}\nUtilisez --help pour voir les options.\n`);
		process.exitCode = 2;
		return;
	}
	if (cli.help) {
		printHelp();
		return;
	}
	if (cli.version) {
		process.stdout.write(`${VERSION}\n`);
		return;
	}
	const report = await scanLocalUsage({
		homeDir: cli.homeDir,
		codeDir: cli.codeDir,
		fast: cli.fast,
		sinceDays: cli.sinceDays,
		maxBytes: cli.maxBytes
	});
	const serialized = `${JSON.stringify(report, null, 2)}\n`;
	if (cli.outPath) {
		fs.mkdirSync(path.dirname(cli.outPath), { recursive: true });
		fs.writeFileSync(cli.outPath, serialized, "utf8");
	}
	if (cli.json) process.stdout.write(serialized);
	else {
		process.stdout.write(`${formatReportTerminal(report)}\n`);
		if (cli.outPath) process.stdout.write("\nRapport JSON écrit avec succès.\n");
	}
}
main().catch(() => {
	process.stderr.write("Erreur interne pendant le scan local.\n");
	process.exitCode = 1;
});
export {};
