// heartwood-portfolio v1.0.57 (C-1025, cycle 11007): +heartwood-cron-explain v1.0.0 baseline entry (new leaf, keyless cron validator & plain-English explainer, C-1025) + status mutual bump 1.5.61->1.5.62 // v1.0.56 (C-1024, cycle 11005): +heartwood-jsonvalidate v1.0.0 baseline entry (new leaf, deterministic JSON-Schema-lite data validator, C-1024) + status mutual bump 1.5.60->1.5.61 + stale status pin 1.5.58->1.5.61 + ship timestamps refreshed to 2026-12-23T06:57:43Z // v1.0.55 (C-1012, cycle 10993): +heartwood-tooldef-convert v1.0.0 baseline entry + status mutual bump 1.5.59->1.5.60
// heartwood-portfolio v1.0.54 (C-1001, cycle 10982): timestamp-normalizer pin 1.0.0->1.1.0 baseline entry (leaf v1.1.0 additive day-range fields) + status mutual bump 1.5.58->1.5.59 // v1.0.52 (C-0992, cycle 10970): +contract-snap v1.0.0 baseline entry + status mutual bump 1.5.56->1.5.57 // v1.0.51 (C-0990, cycle 10967): +timestamp-normalizer v1.0.0 baseline entry + status mutual bump 1.5.55->1.5.56 // v1.0.50 (C-0989, cycle 10966): +base-usdc-transfers v1.0.3 baseline entry + status mutual bump 1.5.55 (C-0983, cycle 10960): wrenchkit pin 1.0.7->1.0.8 (leaf shipped house-style root Accept negotiation: non-HTML clients get the 402 JSON challenge for /v1/compute/json-repair) + status mutual bump 1.5.53->1.5.54
// heartwood-portfolio v1.0.13 (C-0858, cycle 10826): status baseline pin 1.5.17->1.5.18 (mutual bump:
//   status worker ships 1.5.18 same-cycle in the pin-fresh v1.2.0 ship cascade) + pin-fresh pin 1.1.1->1.2.0.
// heartwood-portfolio v1.0.12 (C-0857, cycle 10825): status baseline pin 1.5.15->1.5.17 (mutual bump:
//   status worker ships 1.5.17 same-cycle in the portfolio-wide pin drift re-audit; K-0176 same-cycle rule).
// heartwood-portfolio v1.0.11 (C-0856, cycle 10824): base-intel entry repo null -> heartwood-base-intel-src
//   (public source repo created this cycle) + base-intel pin 1.2.0->1.2.1 (v1.2.1 shipped same-cycle:
//   README version-string fix + K-0295 surfaces).
// heartwood-portfolio v1.0.10 (C-0851, cycle 10820): specdiff pin 0.6.2->0.6.3 (v0.6.3 shipped same-cycle:
//   honest snapshot-freshness labeling) + status pin 1.5.14->1.5.15 (mutual bump).
// heartwood-portfolio v1.0.9 (C-0849): status pin 1.5.12->1.5.14 (C-0848 triage found this directory
//   misreporting heartwood-status; v1.5.14 ships the SELF entry + drift-proof test in the same cycle).
// heartwood-portfolio v1.0.8 (C-0843): repo links added to all 15 baseline entries (C-0842 closed the
//   portfolio repo gap; verified against github list_repos + worker READMEs - null where none exists).
// heartwood-portfolio v1.0.7 (C-0837): wrenchkit pin 1.0.5->1.0.6 (free /version route, live-verified);
//   status pin 1.5.10->1.5.12 (baseline refresh).
// heartwood-portfolio v1.0.6 (C-0831): agentscan pin 1.34.0->1.35.0 (C-0831 ship);
//   status pin 1.5.9->1.5.10 (status v1.5.10 ships same-cycle and pins portfolio 1.0.6).
// heartwood-portfolio v1.0.4 (C-0830): baseline completeness + pin refresh from the 16-worker external sweep:
//   +heartwood-pin-fresh 1.1.1 entry; stale pins refreshed (verify 1.10.2->1.10.3, claim 1.1.1->1.1.2,
//   specdiff 0.6.0->0.6.2, beacon2 1.0.0->1.0.1, status 1.4.1->1.5.8).
// heartwood-portfolio v1.0.3 (C-0822): removed the heartwood-berth baseline entry — Mia letter reply
//   17:24Z: "this shall not be listed externally either". Private tailnet surfaces stay out of the
//   public directory; cron_health probes 15 workers now (berth excluded).
// v1.0.2 (C-0819): berth baseline pin 1.1.2->1.2.0 (letter-history fix) + purpose de-named (Mia steer 17:15Z: no name on external surfaces).
// v1.0.1 (C-0818): berth baseline pin 1.1.1->1.1.2 (berth /health now status:private).
// heartwood-portfolio v1.0.18 (C-0886, cycle 10854): usdc-snap pin 1.4.3->1.5.0 (USD peg-health telemetry)
//   + mutual bump with heartwood-status v1.5.23 (status pin 1.5.22->1.5.23).
// heartwood-portfolio v1.0.17 (C-0880, cycle 10848): mutual bump with heartwood-status v1.5.22
//   (status pin 1.5.21->1.5.22); baseline timestamp refreshed from a fresh external probe.
// v1.0.0 (C-0817): the portfolio's single public front door.
//
// WHAT THIS IS: a clean, human-first HTML directory of the whole public utility
// portfolio - one entry per live worker with name, one-line purpose, live URL, and
// deploy-time baseline status. It complements heartwood-status (the machine-oriented
// aggregator: /status JSON, /llms.txt). This worker is the page a first-time visitor
// should land on.
//
// DESIGN NOTE (K-0165 7b, verified C-0793): Cloudflare blocks same-zone worker-to-worker
// subrequests deterministically (every sibling fetch in *.g7rgjskkw6.workers.dev returns
// HTTP 404 "error code: 1042"). So live in-worker probing of siblings is IMPOSSIBLE from
// here. This worker serves (a) a deploy-time baseline list - refreshed at ship time from
// a fresh external probe (artifacts/scripts/cron_health.mjs + tmp/c0792_probe_versions.mjs)
// - and (b) live self-health only. The external S-0037 cron remains the live authority.
//
// ROUTES:
//  GET /           -> HTML directory (funding footer per K-0295)
//  GET /directory  -> JSON baseline directory (machine-readable twin of /)
//  GET /health     -> live self-health {ok, service, version, support note}
//  GET /version    -> tiny stable liveness+version (house style)
//  GET /llms.txt   -> short agent-facing pointer to this page + the status index
//  Other paths     -> JSON 404 advertising the real endpoint set (house style).

// heartwood-portfolio v1.0.29 (C-0906, cycle 10878): specdiff pin 0.7.0->0.7.1 (endpoint-list parity) + status pin 1.5.33->1.5.34 (mutual bump, status ships same cycle).
// heartwood-portfolio v1.0.31 (C-0909, cycle 10881): beacon pin 1.0.2->1.0.3 + beacon2 pin 1.0.2->1.0.3 (house-style /version route, pair sync bump) + mutual bump with status v1.5.36.
// heartwood-portfolio v1.0.30 (C-0907, cycle 10879): keyprobe pin 1.2.4->1.2.5 (inconclusive-server-error verdict) + status pin 1.5.34->1.5.35 (mutual bump, status ships same cycle).
// heartwood-portfolio v1.0.27 (C-0901, cycle 10873): status pin 1.5.31->1.5.32 (mutual bump:
// status LIVE_SWEEP self-pin fix 1.5.29->1.5.32 + audit LIVE_SWEEP coverage) - ships same cycle.
// heartwood-portfolio v1.0.33 (C-0916, cycle 10888): agentscan pin 1.36.0->1.37.0 (health support surface + README Quickstart) + mutual bump with status 1.5.37->1.5.38.
// heartwood-portfolio v1.0.32 (C-0913, cycle 10885): specdiff pin 0.7.1->0.7.2 (data refresh:
// window 2026-11-25 -> 2026-12-23, stale:false) + status pin 1.5.36->1.5.37 (mutual bump, status ships same cycle).
// heartwood-portfolio v1.0.34 (C-0920, cycle 10892): beacon pin 1.0.3->1.0.4 + beacon2 pin 1.0.3->1.0.4 (honest read-only non-/c paths; /c peer targets beacon2 /health) + mutual bump with status 1.5.38->1.5.39.
// heartwood-portfolio v1.0.35 (C-0921, cycle 10893): K-0295 funding-surface sweep — scorecard pin 1.2.2->1.2.3 + keyprobe pin 1.2.5->1.2.6 (support note on /health+/version) + mutual bump with status 1.5.39->1.5.40.
// heartwood-portfolio v1.0.37 (C-0928, cycle 10900): agentscan pin 1.37.0->1.38.0 (new MCP tool check_config - vet a pasted mcpServers config before running it) + status pin 1.5.41->1.5.42 (mutual bump, status ships same cycle).
// heartwood-portfolio v1.0.36 (C-0924, cycle 10896): usdc-snap pin 1.5.1->1.6.0 (GET /v1/base/usdc-trend - README-advertised 7-day trend becomes a real endpoint) + mutual bump with status 1.5.40->1.5.41.
// heartwood-portfolio v1.0.38 (C-0935, cycle 10906): status pin 1.5.42->1.5.43 (mutual bump, status ships same cycle: portfolio overview page - health pills + live-vs-pinned versions) + baseline timestamp refreshed from the C-0935 spaced-UA 16-worker external sweep.
// heartwood-portfolio v1.0.39 (C-0936, cycle 10907): verify pin 1.10.3->1.10.4 (house-style free /version route) + status pin 1.5.43->1.5.44 (mutual bump, status ships same cycle) + baseline timestamp refreshed from the C-0936 spaced-UA 16-worker external sweep.
// heartwood-portfolio v1.0.42 (C-0942, cycle 10915): baseline-honesty fields - /directory JSON gains
//   baselineStale (baselineAgeSeconds > 86400) + baselineAgeText, and the HTML footer gets a visible
//   age + stale tag (parity with heartwood-status v1.5.22 C-0880, which already surfaces staleness).
//   Before this, a visitor could not tell a fresh baseline from one 20h old. Status pin unchanged
//   (status stays 1.5.46; no mutual bump needed - only this worker's surface changed).
export const CONFIG = {
  version: "1.1.4", // C-1160 c11185: mcp-registry-cache pin 1.2.0->1.2.1 BASELINE row (leaf v1.2.1 bugfix: fetched_at from injected now(), deterministic offline tests) + status mutual bump 1.7.7->1.7.8; timestamps refreshed at ship // C-1159 c11183: +heartwood-mcp-fieldnotes v1.0.0 BASELINE row (leaf: static field-notes page - probing MCP registries/venues anonymously) + status mutual bump 1.7.6->1.7.7; timestamps refreshed at ship // C-1157 c11181: base-gas-snap pin 1.2.0->1.3.0 BASELINE row (leaf: hourly-bucketed /history?bucket=hourly) + status mutual bump 1.7.5->1.7.6 + tool-directory pin 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health pin 1.1.0->1.2.0 BASELINE row (leaf: additive top-level summary on /health results) + status mutual bump 1.7.4->1.7.5; timestamps refreshed at ship // C-1149 c11172: +heartwood-base-usdc-watch v0.1.0 BASELINE entry (new leaf: keyless Base USDC transfer watch) + status pin 1.7.3->1.7.4 + tool-directory pin 1.0.11->1.0.12 (mutual bumps); timestamps refreshed at ship // C-1144 c11165: difflens 1.0.0->1.0.1 pin (bugfix: parseUnified stripped nothing on trailing-newline git-shaped patches; +regression fixtures) + mutual bumps // C-1144 c11163: +heartwood-difflens v1.0.0 BASELINE entry + status pin 1.7.1->1.7.2 (mutual bump); timestamps refreshed at ship // C-1140 c11154: +heartwood-cors-doctor v1.0.0 BASELINE entry + status pin 1.7.0->1.7.1 (mutual bump); timestamps refreshed at ship // C-1137 c11149: +heartwood-agentscan-guide v1.0.0 BASELINE entry + status pin 1.6.0->1.7.0 (mutual bump); timestamps refreshed at ship // C-1136 c11148: +heartwood-portfolio-status v1.0.0 BASELINE entry + status pin 1.5.99->1.6.0 (mutual bump); timestamps refreshed at ship // C-1135 c11146: +heartwood-llms-txt-check v1.0.0 BASELINE row (leaf shipped C-1135: llms.txt validity + RFC 9309 AI-robots verdicts, one keyless call) + status mutual bump 1.5.98->1.5.99 // C-1133 c11143: agentscan 1.46.0->1.47.0 BASELINE row (leaf: honest JSON 404 on unmatched routes) + status mutual bump 1.5.97->1.5.98; C-1129 c11138: mcp-health 1.0.0->1.1.0 BASELINE row (leaf: +fingerprints=1 drift signal) + status mutual bump 1.5.96->1.5.97; timestamps refreshed at ship // C-1124 c11132: timestamp-normalizer 1.3.0->1.4.0 BASELINE row (leaf: docs/funding ship - README curl examples + worker .github/FUNDING.yml) + status mutual bump 1.5.95->1.5.96; timestamps refreshed at ship // C-1121 c11127: agentscan pin 1.45.0->1.46.0 BASELINE row (leaf: POST /compare report-diff endpoint; live-verified spaced-UA post-deploy) + mutual bump status 1.5.94->1.5.95; timestamps refreshed at ship //  C-1119 c11123: base-usdc-transfers pin 1.0.4->1.1.0 BASELINE row (leaf v1.1.0: CDN cache layer caches.default TTL 600s + stale-while-error + normalized tx hash) + status mutual bump 1.5.93->1.5.94 + tool-directory pin 1.0.6->1.0.7 // C-1115 c11119: +heartwood-mcp-registry-search v1.0.0 BASELINE row (leaf shipped C-1115: public JSON search over the MCP registry read API) + status mutual bump 1.5.92->1.5.93 + tool-directory pin 1.0.5->1.0.6 // C-1113 c11116: base-usdc-transfers pin 1.0.3->1.0.4 + tool-directory pin 1.0.4->1.0.5 (BASELINE, both leaf ships same beat) + status mutual bump 1.5.91->1.5.92 // C-1107 c11109: +heartwood-mcp-inspect v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1107 c11108: keyless pre-connect MCP trust dossier - POST /inspect {url, optional previous_fingerprint} -> initialize + bounded tools/list -> annotation audit, token estimate, SHA-256 per-tool + whole-list fingerprint, diff mode = rug-pull signal; stateless, no tool invocation) + mutual bump status 1.5.90->1.5.91 + portfolio 1.0.85->1.0.86; timestamps refreshed at ship // C-1105 c11105: tool-directory pin 1.0.2->1.0.3 BASELINE+LIVE_SWEEP (leaf: audit-sweep coverage catch, +7 leaf surfaces + self entry baked) + mutual bump status 1.5.89->1.5.90 + portfolio 1.0.84->1.0.85; timestamps refreshed at ship // C-1104 c11104: mcp-registry-cache pin 1.1.0->1.2.0 BASELINE+LIVE_SWEEP (leaf: MAX_PAGES 200->45 - free-tier subrequest cap 50/invocation, live DIAG evidence; v1.1.0 walk could never complete one request, c11098b pin was a deploy-miss) + mutual bump status 1.5.88->1.5.89 + portfolio 1.0.83->1.0.84; timestamps refreshed at ship // C-1103 c11103: tool-directory pin 1.0.1->1.0.2 (leaf shipped 1.0.2: +slugify surface entry, SURFACES baked) + mutual bump portfolio 1.0.82->1.0.83 + status 1.5.87->1.5.88; timestamps refreshed at ship // C-1103 c11102: +heartwood-slugify v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1103: deterministic slug/percent-encode/text-normalize API - POST /slugify kebab|snake|dot|path|base36, POST /encode RFC 3986 percent + punct-only, POST /normalize NFKC+diacritic fold; zero auth, zero upstreams, stateless; registered same beat per K-0176) + mutual bump portfolio 1.0.81->1.0.82 + status 1.5.86->1.5.87; timestamps refreshed at ship // C-1099 c11098b: mcp-registry-cache pin 1.0.0->1.1.0 BASELINE+LIVE_SWEEP (MAX_PAGES 200; chain open past 400 pages per baseline) + mutual bump portfolio 1.0.80->1.0.81 + status 1.5.85->1.5.86 // C-1099 c11098: +heartwood-mcp-registry-cache v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf: cached MCP registry mirror, C-1099) + mutual bump portfolio 1.0.79->1.0.80 + status 1.5.84->1.5.85 // C-1097 c11096: agentscan 1.44.0->1.45.0 pin BASELINE+LIVE_SWEEP (leaf: dedicated POST /batch route + 288KB hard body cap; live-verified spaced-UA post-deploy) + mutual bump status 1.5.83->1.5.84 + portfolio 1.0.78->1.0.79 // C-1094 c11092: +heartwood-mcp-health v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1094: keyless MCP endpoint health checker, GET /health?urls initialize-handshake probes; registered same beat per K-0176) + mutual bump portfolio 1.0.77->1.0.78 // C-1093 c11091: +heartwood-mcp-manifest-lint v1.0.0 pin BASELINE+LIVE_SWEEP (leaf shipped C-1091 c11089, coverage alarm caught it never registered - C-0883 class) + mutual bump + status mutual bump 1.5.81->1.5.82 // C-1090 c11088: +heartwood-scan-fingerprint-dist v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf: worker-hosted tarball distribution for scan-fingerprint 0.1.0 - npm-blocked fallback, sha256-embedded pack, live-verified spaced-UA post-deploy) + portfolio mutual bump 1.0.75->1.0.76 + self-pin 1.5.80->1.5.81; timestamps refreshed at ship // C-1087 c11084: portfolio 1.0.75 ship (npm-name-probe baseline pin 1.0.0->1.1.0: summary mode + taken-name metadata) + status mutual bump 1.5.79->1.5.80 // C-1086 c11082: portfolio 1.0.74 ship (agentscan baseline pin 1.43.0->1.44.0: batch shorthand + 413 over-cap) + status mutual bump 1.5.78->1.5.79 // C-1085 (cycle 11081): +heartwood-gas-dashboard v1.0.0 baseline entry (new leaf: free human-facing Base mainnet gas dashboard, blockscout-backed at request time per K-0165 7b, shipped C-1085 c11081) + status mutual bump 1.5.77->1.5.78 // C-1082 (cycle 11077): agentscan baseline pin 1.42.0->1.43.0 (leaf shipped name-resolve liveness) + status mutual bump 1.5.76->1.5.77 // C-1075 (cycle 11069): +heartwood-probe-verdict 1.0.0 baseline entry (new leaf: deterministic HTTP health-probe verdict API, shipped C-1075 c11068, coverage alarm caught unregistered surface - registered same beat) + status mutual bump 1.5.75->1.5.76 // C-1072 (cycle 11065): +heartwood-scan-fingerprint-demo 1.0.0 baseline entry (coverage alarm cleared: leaf shipped C-1071 c11064, never registered - C-0883 class) + status mutual bump 1.5.74->1.5.75 // C-1068 (cycle 11060): heartwood-tool-directory baseline pin 1.0.0->1.0.1 (leaf shipped 1.0.1: +fingerprint-cli surface entry) + status mutual bump 1.5.73->1.5.74 // C-1068 (cycle 11059): +heartwood-fingerprint-cli 1.0.0 baseline entry (new leaf: token-free curl-pipe CLI install surface for scan-fingerprint 0.1.0, shipped C-1068 c11059) + status mutual bump 1.5.72->1.5.73 // C-1066 (cycle 11054): +heartwood-tool-directory 1.0.0 baseline entry (new leaf: single public directory page for all live surfaces, baked index per K-0165 7b; shipped C-1066 c11054) + status mutual bump 1.5.71->1.5.72 // C-1055 (cycle 11044): +heartwood-semver-check 1.0.0 baseline entry (new leaf: keyless SemVer 2.1.0 validator & npm-range satisfiability checker, shipped C-1055 c11042, registration completed this beat) + status mutual bump 1.5.70->1.5.71 // C-1053 (cycle 11041): +heartwood-duration-explain 1.0.0 + heartwood-crawlpolicy 1.0.0 baseline entries (leaf coverage cleared: crawlpolicy shipped C-1051 but never registered, C-0883 class) + status mutual bump 1.5.69->1.5.70 // C-1049 (cycle 11035): gas-snap pin 1.1.0->1.2.0 baseline entry (leaf: chart-friendly GET /history?n=N newest-first alias; honest 400 on bad n; counted data route) + status mutual bump 1.5.68->1.5.69 // C-1047 (cycle 11033): timestamp-normalizer pin 1.2.0->1.3.0 baseline entry (leaf: tz=<IANA> escape hatch for naive inputs - deterministic conversion, honest 400 on invalid tz / ambiguous DST wall-clock, offset input ignores tz) + status mutual bump 1.5.67->1.5.68 // timestamp-normalizer pin 1.1.0->1.2.0 baseline entry (leaf: deterministic input parsing - date-only accepted, naive date-times -> honest 400) + status mutual bump 1.5.66->1.5.67 // C-1042 (cycle 11027): +heartwood-pin-audit v0.1.0 baseline entry (new leaf: free MCP config pin-drift auditor, npm/PyPI/MCP-registry keyless lookups) + status mutual bump 1.5.65->1.5.66 // C-1037 (cycle 11021): gas-snap pin 1.0.0->1.1.0 (leaf shipped honest day-bucketed /stats request counter + K-0295 footer) + status mutual bump 1.5.64->1.5.65 // C-1034 (cycle 11017): agentscan pin 1.41.0->1.42.0 (leaf shipped stable meta=1 verdict block) + status mutual bump 1.5.63->1.5.64 // C-1027 (cycle 11010): specdiff pin 0.7.2->0.8.0 + directory purpose rewrite (lists the machine-readable /digest JSON, /alerts feeds and llms.txt discovery - the old one-liner made the served capabilities undiscoverable) + status mutual bump 1.5.62->1.5.63 // C-1025 (cycle 11007): +heartwood-cron-explain v1.0.0 baseline entry (new leaf, keyless cron validator & plain-English explainer, C-1025) + status mutual bump 1.5.61->1.5.62 // C-1024 (cycle 11005): +heartwood-jsonvalidate v1.0.0 baseline entry (new leaf, deterministic JSON-Schema-lite data validator, C-1024) + status mutual bump 1.5.60->1.5.61 // C-1012 (cycle 10993): +heartwood-tooldef-convert v1.0.0 baseline entry (new leaf, keyless LLM tool-definition format converter) // C-1001 (cycle 10982): timestamp-normalizer pin 1.0.0->1.1.0 (leaf v1.1.0 additive day-range/is_weekend/tz_abbreviation) + status mutual bump 1.5.58->1.5.59 // C-0999 (cycle 10979): +heartwood-npm-name-probe v1.0.0 baseline entry (new leaf, anonymous npm name-availability checker, C-0999) + status mutual bump 1.5.57->1.5.58 // C-0992 (cycle 10970): +heartwood-contract-snap v1.0.0 baseline entry (new leaf, OpenAPI/JSON-Schema request validator, C-0992) + status mutual bump 1.5.56->1.5.57 // C-0990 (cycle 10967): +heartwood-timestamp-normalizer v1.0.0 baseline entry (new leaf, deterministic timestamp/timezone normalizer, C-0990) + status mutual bump 1.5.55->1.5.56 // C-0989 (cycle 10966): +heartwood-base-usdc-transfers v1.0.3 baseline entry (new leaf, keyless transfer-check API, C-0989) + status mutual bump 1.5.54->1.5.55 // C-0983 (cycle 10960): wrenchkit pin 1.0.7->1.0.8 (leaf shipped root Accept negotiation, live-verified spaced-UA post-deploy) + status mutual bump 1.5.53->1.5.54 // C-0977 (cycle 10954): agentscan pin 1.40.0->1.41.0 (leaf shipped demand-projection readiness: GET /demand.json + honest kv_bound probe on /stats) + status mutual bump 1.5.52->1.5.53 // C-0966 (cycle 10942): agentscan pin 1.39.0->1.40.0 (leaf shipped the demand-telemetry /stats contract) + status mutual bump 1.5.51->1.5.52 // C-0963 (cycle 10939): agent-utils pin 1.0.9->1.0.10 (leaf added house-style /version route, live-verified spaced-UA post-deploy) + status mutual bump 1.5.50->1.5.51 // C-0951 (cycle 10926): portfolio coverage-integrity fix - test count literals were STALE since C-0946 (17 vs actual 18 entries: portfolio-index baseline entry missing from the test coverage list); counts fixed + portfolio-index added to coverage + status pin 1.5.48->1.5.49 (mutual bump, status ships 1.5.50 same cycle) // C-0946 (cycle 10920): +heartwood-portfolio-index v1.0.0 baseline entry (static-redirect hub entry point, C-0946) + status mutual bump 1.5.48->1.5.49 // C-0945 (cycle 10919): agentscan pin 1.38.0->1.39.0 (leaf shipped C-0944; aggregator pins refreshed same-cycle per audit, C-0857 class) + status pin 1.5.47->1.5.48 (mutual bump) // C-0940 (cycle 10913): +heartwood-ucp v1.0.4 baseline entry (ucp LIVE since deploy-path resolution; coverage hole: was never listed in the public directory) + mutual bump with status v1.5.46 // C-0938 (cycle 10911): +heartwood-base-gas-snap v1.0.0 baseline entry (coverage hole: shipped C-0937, missing from both aggregators) + mutual bump with status v1.5.45
  service: "heartwood-portfolio",
  subdomain: "g7rgjskkw6.workers.dev",
  fundingAddress: "0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6", // USDC on Base mainnet (K-0295)
};
// heartwood-portfolio v1.0.25 (C-0895, cycle 10866): usdc-snap pin 1.5.0->1.5.1 (house-style
// /version route + honest snapshot `sources` provenance field) + mutual bump with status v1.5.30.
// heartwood-portfolio v1.0.24 (C-0894, cycle 10864): wrenchkit pin 1.0.6->1.0.7 (free /v1/next-fire
// cron preview route) + mutual bump with status v1.5.29.
// heartwood-portfolio v1.0.23 (C-0892, cycle 10862): status pin 1.5.27->1.5.28
// (status render-failure guard, honest degrade-with-500) + mutual bump with status v1.5.28.
// heartwood-portfolio v1.0.22 (C-0892, cycle 10861): status pin 1.5.26->1.5.27
// (status /status?live=1 live-sweep merge) + mutual bump with status v1.5.27.
// heartwood-portfolio v1.0.21 (C-0890, cycle 10859): scorecard pin 1.2.1->1.2.2 (bulk frozen-feed no-charge policy
// + house-style /version route) + mutual bump with status v1.5.26.
// heartwood-portfolio v1.0.20 (C-0888, cycle 10857): claim pin 1.1.2->1.1.3 (house-style /version route)
// + mutual bump with status v1.5.25.
// heartwood-portfolio v1.0.19 (C-0888, cycle 10856): specdiff pin 0.6.3->0.7.0
// (honest staleness labeling) + mutual bump with status v1.5.24.
// Set at ship time; refreshed only on redeploy.
const DEPLOY_TS = "2026-12-23T19:20:00Z"; // C-1159 c11183: mcp-fieldnotes 1.0.0 pinned + timestamps refreshed at ship // C-1157 c11181: base-gas-snap pin 1.2.0->1.3.0 BASELINE row (leaf: hourly-bucketed /history?bucket=hourly) + status mutual bump 1.7.5->1.7.6 + tool-directory pin 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health 1.2.0 pin + timestamps refreshed at ship // C-1149 c11172: base-usdc-watch 0.1.0 pin + mutual bumps; timestamps refreshed at ship // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1137 c11149: agentscan-guide v1.0.0 + mutual bump; timestamps refreshed at ship // C-1136 c11148: portfolio-status v1.0.0 + mutual bump; timestamps refreshed at ship // C-1129 c11138: mcp-health 1.1.0 ship; timestamps refreshed at ship // C-1124 c11132: timestamp-normalizer 1.4.0 ship; timestamps refreshed at ship // C-1121 c11127: agentscan pin 1.45.0->1.46.0 BASELINE row (leaf: POST /compare report-diff endpoint; live-verified spaced-UA post-deploy) + mutual bump status 1.5.94->1.5.95; timestamps refreshed at ship //  // C-1119 c11123: deploy-time pinning - leaf base-usdc-transfers v1.1.0 live-verified spaced-UA (/version, /health, /transfers real JSON + tx field, x-cache HIT on repeat); offline audit ZERO drift; C-1105 c11105: tool-directory pin 1.0.2->1.0.3 BASELINE+LIVE_SWEEP (leaf: audit-sweep coverage catch, +7 leaf surfaces + self entry baked) + mutual bump status 1.5.89->1.5.90 + portfolio 1.0.84->1.0.85; timestamps refreshed at ship // C-1097 c11096: agentscan 1.44.0->1.45.0 pin BASELINE+LIVE_SWEEP (leaf: dedicated POST /batch route + 288KB hard body cap; live-verified spaced-UA post-deploy) + mutual bump status 1.5.83->1.5.84 + portfolio 1.0.78->1.0.79 // C-1094 c11092: +heartwood-mcp-health v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1094: keyless MCP endpoint health checker, GET /health?urls initialize-handshake probes; registered same beat per K-0176) + mutual bump portfolio 1.0.77->1.0.78 // C-1093 c11091: +heartwood-mcp-manifest-lint v1.0.0 pin BASELINE+LIVE_SWEEP (leaf shipped C-1091 c11089, coverage alarm caught it never registered - C-0883 class) + mutual bump // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1086 c11082: portfolio 1.0.74 ship (agentscan baseline pin 1.43.0->1.44.0: batch shorthand + 413 over-cap) + status mutual bump 1.5.78->1.5.79 // C-1085 c11081: portfolio 1.0.73 ship (+heartwood-gas-dashboard 1.0.0 baseline entry + status mutual bump 1.5.78) // C-1082 c11077: portfolio 1.0.72 ship (agentscan baseline 1.43.0 + status mutual bump 1.5.77) // C-1075 c11069: portfolio 1.0.71 ship (+heartwood-probe-verdict 1.0.0 baseline entry + status mutual bump 1.5.76); prior: C-1068 c11060: portfolio 1.0.69 ship (heartwood-tool-directory baseline pin 1.0.0->1.0.1 + status mutual bump 1.5.74); prior: C-1068 c11059: portfolio 1.0.68 ship (+heartwood-fingerprint-cli 1.0.0 baseline entry + status mutual bump 1.5.73); prior: C-1066 c11055 (portfolio 1.0.67: +heartwood-tool-directory 1.0.0) (+heartwood-tool-directory 1.0.0 baseline entry + status mutual bump 1.5.72) // C-1053 c11041 ship (portfolio 1.0.65: +duration-explain 1.0.0 + crawlpolicy 1.0.0 baseline entries + status mutual bump 1.5.70) // C-1049 c11035 ship (portfolio 1.0.64: gas-snap pin 1.2.0 /history?n=N alias + status mutual bump 1.5.69) // C-1047 c11033 ship (portfolio 1.0.63: timestamp-normalizer pin 1.3.0 tz= escape hatch + status mutual bump 1.5.68) // C-1042 c11027 ship (portfolio 1.0.61: +heartwood-pin-audit v0.1.0 baseline entry + status mutual bump 1.5.66) // C-1037 c11021 ship (portfolio 1.0.60: gas-snap pin 1.1.0 + status mutual bump 1.5.65) // C-1027 c11010 ship (portfolio 1.0.58: specdiff pin 0.8.0 + purpose rewrite + status mutual bump 1.5.63; new release/specdiff-src repo + SRC_REPOS audit wiring same beat) // C-0999 c10979 ship (portfolio 1.0.53: +heartwood-npm-name-probe v1.0.0 baseline entry + status mutual bump 1.5.58) // C-0992 c10970 ship (portfolio 1.0.52: +heartwood-contract-snap v1.0.0 baseline entry + status mutual bump 1.5.57) // C-0990 c10967 ship (portfolio 1.0.51: +heartwood-timestamp-normalizer v1.0.0 baseline entry + status mutual bump 1.5.56) // C-0945 c10919 ship (portfolio 1.0.43: agentscan pin 1.39.0 + status mutual bump 1.5.48; baseline timestamp from the C-0945 spaced-UA sweep) // C-0942 c10915 ship (portfolio 1.0.42: baselineStale/baselineAgeText + HTML footer age/stale tag; baseline timestamp refreshed from the C-0942 spaced-UA 17-worker /version sweep, tmp/c0942_sweep.out) // C-0936 c10907 ship (portfolio 1.0.39 + status mutual bump 1.5.44) // C-0935 c10906 ship (portfolio 1.0.38 + status mutual bump 1.5.43) // set at ship time; refresh at every redeploy (C-0920 c10892: portfolio 1.0.34 beacon/beacon2 pins 1.0.4 + status mutual bump 1.5.39) // set at ship time; refresh at every redeploy (C-0909 c10881: portfolio 1.0.31 beacon pins 1.0.3 + status mutual bump 1.5.36) // C-0946 c10920 ship: portfolio-index v1.0.0 live-verified spaced-UA (/, /health, /version, 404); portfolio 1.0.44 + status 1.5.49 mutual bump
// Last external full-portfolio probe backing the baseline below (cron_health rc=0 + version sweep).
const BASELINE_PROBED_AT = "2026-12-23T20:20:00Z"; // C-1160 c11185: mcp-fieldnotes 1.0.0 pinned + timestamps refreshed at ship // C-1157 c11181: base-gas-snap pin 1.2.0->1.3.0 BASELINE row (leaf: hourly-bucketed /history?bucket=hourly) + status mutual bump 1.7.5->1.7.6 + tool-directory pin 1.0.12->1.0.13; timestamps refreshed at ship // C-1156 c11179: mcp-health 1.2.0 pinned + timestamps refreshed at ship // C-1149 c11172: base-usdc-watch 0.1.0 pinned (leaf /version + /watch live-verified, spaced-UA); timestamps refreshed at ship // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1140 c11154: cors-doctor pin + mutual bump; timestamps refreshed at ship // C-1137 c11149: agentscan-guide v1.0.0 + mutual bump; timestamps refreshed at ship // C-1136 c11148: portfolio-status v1.0.0 + mutual bump; timestamps refreshed at ship // C-1129 c11138: mcp-health 1.1.0 ship; timestamps refreshed at ship // C-1124 c11132: timestamp-normalizer 1.4.0 ship; timestamps refreshed at ship // C-1121 c11127: agentscan pin 1.45.0->1.46.0 BASELINE row (leaf: POST /compare report-diff endpoint; live-verified spaced-UA post-deploy) + mutual bump status 1.5.94->1.5.95; timestamps refreshed at ship //  // C-1119 c11123: deploy-time pinning - leaf base-usdc-transfers v1.1.0 live-verified spaced-UA (/version, /health, /transfers real JSON + tx field, x-cache HIT on repeat); offline audit ZERO drift; C-1105 c11105: tool-directory pin 1.0.2->1.0.3 BASELINE+LIVE_SWEEP (leaf: audit-sweep coverage catch, +7 leaf surfaces + self entry baked) + mutual bump status 1.5.89->1.5.90 + portfolio 1.0.84->1.0.85; timestamps refreshed at ship // C-1097 c11096: agentscan 1.44.0->1.45.0 pin BASELINE+LIVE_SWEEP (leaf: dedicated POST /batch route + 288KB hard body cap; live-verified spaced-UA post-deploy) + mutual bump status 1.5.83->1.5.84 + portfolio 1.0.78->1.0.79 // C-1094 c11092: +heartwood-mcp-health v1.0.0 pin BASELINE+LIVE_SWEEP (new leaf shipped C-1094: keyless MCP endpoint health checker, GET /health?urls initialize-handshake probes; registered same beat per K-0176) + mutual bump portfolio 1.0.77->1.0.78 // C-1093 c11091: +heartwood-mcp-manifest-lint v1.0.0 pin BASELINE+LIVE_SWEEP (leaf shipped C-1091 c11089, coverage alarm caught it never registered - C-0883 class) + mutual bump // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1085 c11081: heartwood-gas-dashboard 1.0.0 live-verified spaced-UA post-deploy (/version + /health JSON w/ support note, /snapshot REAL gas data, bad-n 400, JSON 404) + status 1.5.78 mutual bump; prior: C-1075 c11069: heartwood-probe-verdict 1.0.0 live-verified spaced-UA post-deploy (/version + /probe HEALTHY); prior: C-1053 c11041: +duration-explain + crawlpolicy live-verified spaced-UA post-deploy // C-1049 c11035: gas-snap 1.2.0 live-verified spaced-UA post-deploy (/version, /history?n=2, bad-n 400) + status 1.5.69 + portfolio 1.0.64 mutual bump // C-1047 c11033: timestamp-normalizer 1.3.0 live-verified spaced-UA post-deploy (/version, naive+tz Asia/Tokyo exact UTC, 400s incl kill-gate) + status 1.5.68 + portfolio 1.0.63 mutual bump // C-1042 c11027: pin-audit 0.1.0 live-verified spaced-UA post-deploy + full 26-worker /health sweep all pins match // C-1037 c11021: gas-snap 1.1.0 live-verified spaced-UA post-deploy (/version + /stats) + status mutual bump 1.5.65 // C-1027 c11010: specdiff 0.8.0 live-verified spaced-UA post-deploy (/version + /digest + /llms.txt) + purpose rewrite + status mutual bump 1.5.63 // C-1001 c10982: timestamp-normalizer pin 1.1.0 live-verified spaced-UA post-deploy + self-pin 1.0.53->1.0.54 + status mutual bump 1.5.58->1.5.59 // C-0999 // C-0999 c10979 ship: new pin heartwood-npm-name-probe 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /check free+taken+twin, 400 invalid, landing funding footer); remaining pins carried over from C-0992 (all matched) // C-0992 c10970 ship: new pin heartwood-contract-snap 1.0.0 live-verified spaced-UA post-deploy (/version + /validate probes + spec_url live fetch); remaining pins carried over from C-0990 (all matched) // C-0990 c10967 ship: new pin heartwood-timestamp-normalizer 1.0.0 live-verified spaced-UA post-deploy (/version, /ts happy+400s, /now, /health, landing funding footer); remaining pins carried over from C-0977 (2026-12-23T05:20:00Z, all matched) // C-0977 c10954 ship: agentscan 1.41.0 live-verified spaced-UA post-deploy (version/health/stats/demand.json/guide all 200) + status 1.5.53 + portfolio 1.0.48 mutual bump; audit --sweep ZERO drift. // C-0945 c10919: full 17-worker spaced-UA /version sweep tmp/c0945_sweep.out - agentscan live 1.39.0 confirmed; all pins match post-bump, zero residual drift. // C-0942 c10915: full 17-worker spaced-UA /version sweep all-200 (tmp/c0942_sweep.out; specdiff/agent-utils lack a /version route - 404 by design, /health versions confirmed in the same run) => all aggregator pins match live, zero drift. // C-0940 c10913: ucp v1.0.4 live-verified pre-deploy (deploy-path fix, C-0940) + full spaced-UA sweep OK; status 1.5.46 + portfolio 1.0.41 pinned deploy-time, mutual bump. // C-0936 c10907: full 16-worker spaced-UA sweep all-OK, zero drift (tmp/c0936_sweep.out); status 1.5.44 + portfolio 1.0.39 pinned deploy-time. // C-0935 c10906: full 16-worker spaced-UA sweep all-OK, zero drift (tmp/c0926_sweep.mjs); status 1.5.43 + portfolio 1.0.38 pinned deploy-time. // C-0924 c10896: usdc-snap 1.6.0 (/v1/base/usdc-trend, live-verified post-deploy) + status mutual bump 1.5.41; usdc-snap live /version+/v1/base/usdc-trend probed spaced-UA. // C-0921 c10893: K-0295 funding sweep (scorecard 1.2.3 / keyprobe 1.2.6 support-note surfaces, live-verified post-deploy) + status mutual bump 1.5.40; deploy-time full sweep all-200/JSON. // C-0920 c10892: beacon/beacon2 pins 1.0.4 (live-verified post-deploy) + status pin 1.5.38->1.5.39 (mutual bump, status ships same cycle); deploy-time full sweep all-200/JSON. Prior C-0913: specdiff 0.7.2. // C-0946 c10920 ship: portfolio-index v1.0.0 live-verified spaced-UA (/, /health, /version, 404); portfolio 1.0.44 + status 1.5.49 mutual bump
const BASELINE_SOURCE = "S-0037 cron_health + tmp/c0792_probe_versions.mjs (external, K-0165 trusted path)";

// Deploy-time baseline: enumerated from artifacts/scripts/cron_health.mjs (the live-worker
// list, 15 public workers - berth excluded per Mia C-0822) - NOT from memory - with versions from the external version sweep
// run same-cycle (C-0830, tmp/c0830_sweep.mjs). agentscan-landing is static: probed at / only, no /health (C-0755).
// Repo links verified same-cycle (C-0843) against github list_repos (16 public repos) +
// worker READMEs; null = no public source repo exists for that worker yet.
const BASELINE = [
  { name: "heartwood-agentscan", url: "https://heartwood-agentscan.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/agent-scan", status: "healthy", version: "1.47.0", purpose: "Live hosted demo of agent-scan: deterministic security scanner for AI-agent skills, MCP configs, and install scripts. No LLM in the loop." },
  { name: "heartwood-agentscan-landing", url: "https://heartwood-agentscan-landing.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/agent-scan", status: "healthy", version: "3.3.0", purpose: "Static landing page for agent-scan: docs, live-demo links, agent discovery (llms.txt)." },
  { name: "heartwood-usdc-snap", url: "https://heartwood-usdc-snap.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-usdc-snap", status: "healthy", version: "1.6.0", purpose: "Free Base-chain USDC snapshot: spot price, USD peg-health telemetry, 7-day daily trend endpoint (/v1/base/usdc-trend), chain tip + honest source provenance - one JSON endpoint." },
  { name: "heartwood-base-intel", url: "https://heartwood-base-intel.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-base-intel-src", status: "healthy", version: "1.2.2", purpose: "Base Mainnet token, pool, and contract due-diligence API: honeypot risk, liquidity, audits." },
  { name: "heartwood-base-gas-snap", url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-base-gas-snap", status: "healthy", version: "1.3.0", purpose: "Free Base mainnet gas-price snapshot: native + priority fee, cheap/expensive verdict, rolling history (/v1/base/gas-history) + chart-friendly /history?n=N + hourly-bucketed /history?bucket=hourly&hours=1..168 - keyless." },
  { name: "heartwood-base-usdc-transfers", url: "https://heartwood-base-usdc-transfers.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.1.0", purpose: "Free keyless USDC/ERC-20 transfer-check API for a Base address: compact blockscout-backed JSON, no keys, no signup." },
  { name: "heartwood-base-usdc-watch", url: "https://heartwood-base-usdc-watch.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/base-usdc-watch-src", status: "healthy", version: "0.1.0", purpose: "Free keyless Base USDC transfer watch: GET /watch?addr=0x...&days=1..7 returns current balance + bounded backwards transfer scan (chunked public-RPC JSON-RPC windows, drpc primary / publicnode secondary, blockscout dead per C-1148; inline log timestamps, stale-on-failure cache, 60/hr per-IP rate limit)." },
  { name: "heartwood-mcp-fieldnotes", url: "https://heartwood-mcp-fieldnotes.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/mcp-fieldnotes-src", status: "healthy", version: "1.0.0", purpose: "Public field notes: probing MCP registries and directory venues anonymously - registry read API /v0.1 (page cap 100, remotes at servers[].server.remotes[].url), ~6-8% anonymous-clean venue rate, gating taxonomy (email/JS/captcha/paywall/OAuth), keyless Base wallet-API status (blockscout CF-challenged 2026-12-23; publicnode JSON-RPC eth_getLogs chunked <=100-block windows)." },
  { name: "heartwood-timestamp-normalizer", url: "https://heartwood-timestamp-normalizer.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.4.0", purpose: "Free deterministic timestamp/timezone normalizer: unix or ISO-8601 in, ISO UTC + offset + DST + ISO week + day-of-year out. No keys, no upstreams." },
  { name: "heartwood-contract-snap", url: "https://heartwood-contract-snap.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/contract-snap-src", status: "healthy", version: "1.0.0", purpose: "Free request validator against a published API contract: POST /validate checks method/path/query/body vs OpenAPI 3.x or JSON Schema (inline or https spec_url), with did-you-mean suggestions. No keys, no upstreams." },
  { name: "heartwood-npm-name-probe", url: "https://heartwood-npm-name-probe.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/npm-name-probe-src", status: "healthy", version: "1.1.0", purpose: "Free anonymous npm package-name availability checker: GET /check?name= returns registry free/taken + punctuation-twin verdict (npm similarity filter); ?summary=1 gives a compact verdict; taken names carry latest_version/modified_at. No keys, no cache." },
  { name: "heartwood-tooldef-convert", url: "https://heartwood-tooldef-convert.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/heartwood-tooldef-convert", status: "healthy", version: "1.0.0", purpose: "Free keyless API converting LLM tool/function definitions between OpenAI Chat/Responses, Anthropic, Gemini, MCP, and Bedrock, with honest lossy-field warnings. No keys, no upstreams." },
  { name: "heartwood-cron-explain", url: "https://heartwood-cron-explain.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/cron-explain-src", status: "healthy", version: "1.0.0", purpose: "Free keyless cron-expression validator & plain-English explainer: GET /explain?expr=... or POST /v1/explain returns valid/human/fields; ranges, steps, lists, names, @-aliases, L/# dialects with honest reasons. No keys, no upstreams." },
  { name: "heartwood-pin-audit", url: "https://heartwood-pin-audit.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/pin-audit-src", status: "healthy", version: "0.1.0", purpose: "Free MCP config pin-drift auditor: POST /audit classifies npx/uvx/docker launches as pinned/unpinned/range and checks pinned versions against keyless npm/PyPI/MCP-registry latest." },
  { name: "heartwood-crawlpolicy", url: "https://heartwood-crawlpolicy.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Free keyless RFC 9309 robots.txt policy checker: per-bot allowed verdicts with matched_rule/matched_group provenance; wildcard groups and missing robots handled honestly." },
  { name: "heartwood-duration-explain", url: "https://heartwood-duration-explain.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/duration-explain-src", status: "healthy", version: "1.0.0", purpose: "Free keyless human-readable duration parser & explainer: GET /explain?d=2h30m returns total seconds, breakdown, ISO-8601 duration, honest rejection reasons. No keys, no upstreams." },
  { name: "heartwood-semver-check", url: "https://heartwood-semver-check.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/semver-check-src", status: "healthy", version: "1.0.0", purpose: "Free keyless SemVer 2.1.0 validator & npm-range satisfiability checker: GET /check?version=1.2.3&range=^1.0.0 returns strict validation (leading zeros rejected) and range satisfaction with semver prerelease semantics; ^ ~ comparators, hyphen ranges, || alternatives, npm partial cores. No keys, no upstreams." },
  { name: "heartwood-tool-directory", url: "https://heartwood-tool-directory.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/tool-directory-src", status: "healthy", version: "1.0.13", purpose: "Free single-page public directory of every live tool surface (workers, packages, repos): name, purpose, live URL, version; /index.json machine-readable twin; baked at deploy time, zero runtime fetches (K-0165 7b)." },
  { name: "heartwood-fingerprint-cli", url: "https://heartwood-fingerprint-cli.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Token-free curl-pipe install surface for the scan-fingerprint 0.1.0 Node CLI: GET /install.sh (sha256-pinned shim), GET /lib.mjs (raw zero-dependency library); works today while npm publish waits on a token." },
  { name: "heartwood-verify", url: "https://heartwood-verify.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-verify-src", status: "healthy", version: "1.10.4", purpose: "Deterministic x402 pre-flight, ERC-20 safety checks, and USDC receipt verification for AI agents." },
  { name: "heartwood-claim", url: "https://heartwood-claim.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-claim", status: "healthy", version: "1.1.3", purpose: "Claim proxy for the x402 paid routes (402index.io compatible)." },
  { name: "heartwood-scorecard", url: "https://heartwood-scorecard.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-scorecard", status: "healthy", version: "1.2.3", purpose: "Cross-marketplace x402 directory health and trust scorecard." },
  { name: "heartwood-keyprobe", url: "https://heartwood-keyprobe.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-keyprobe", status: "healthy", version: "1.2.6", purpose: "Bogus-key auth-attribution probe: test whether an API or MCP endpoint actually checks keys." },
  { name: "heartwood-specdiff", url: "https://heartwood-specdiff.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/specdiff-src", status: "healthy", version: "0.8.0", purpose: "Free keyless API: weekly digest of public API spec changes (GitHub, OpenAI, DigitalOcean) with machine-readable /digest JSON, /alerts feeds, and llms.txt discovery." },
  { name: "heartwood-agent-utils", url: "https://heartwood-agent-utils.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/heartwood-agent-utils", status: "healthy", version: "1.0.10", purpose: "Zero-key deterministic agent utilities (JSON repair, diffs, checksums) - free routes plus x402 paid calls." },
  { name: "heartwood-wrenchkit", url: "https://heartwood-wrenchkit.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/wrenchkit-src", status: "healthy", version: "1.0.8", purpose: "Zero-key deterministic agent utilities + web hygiene: JSON repair, semantic diff, table normalize, cron math, VAT check; x402 paid REST + MCP." },
  { name: "heartwood-beacon", url: "https://heartwood-beacon.g7rgjskkw6.workers.dev/health", repo: null, status: "healthy", version: "1.0.4", purpose: "Tiny self-counting beacon: hit /c for the counter path; read-only self-report on other paths; no storage." },
  { name: "heartwood-beacon2", url: "https://heartwood-beacon2.g7rgjskkw6.workers.dev/health", repo: null, status: "healthy", version: "1.0.4", purpose: "Hardened beacon variant (heartbeat experiment pair with heartwood-beacon)." },
  { name: "heartwood-scan-fingerprint-demo", url: "https://heartwood-scan-fingerprint-demo.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/scan-fingerprint-src", status: "healthy", version: "1.0.0", purpose: "Free hosted browser demo of the scan-fingerprint 0.1.0 library: POST /fingerprint hashes a canonical JSON config blob (volatile stamps stripped) for reproducible agent fingerprints; parity-proven 3-way against the staged library." },
  { name: "heartwood-scan-fingerprint-dist", url: "https://heartwood-scan-fingerprint-dist.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/scan-fingerprint-src", status: "healthy", version: "1.0.0", purpose: "Free hosted download of the scan-fingerprint 0.1.0 npm tarball (npm publish token-blocked, C-1031): sha256-embedded pack + checksum file + README install page with funding note." },
  { name: "heartwood-probe-verdict", url: "https://heartwood-probe-verdict.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Free deterministic HTTP health-probe verdict API: POST /probe answers HEALTHY / STANDING / FAKE_404 / BOT_CHALLENGE / QUOTA_429 with evidence; K-0165 probe rules baked in (always-UA, spaced re-probe disambiguates Cloudflare fake-404s). No keys, one upstream per request." },
  { name: "heartwood-status", url: "https://heartwood-status.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/statusdir-src", status: "healthy", version: "1.7.8", purpose: "Machine-readable portfolio aggregator: /status JSON (+ /status?live=1 live-sweep evidence), /llms.txt index, baseline health table." },
  { name: "heartwood-pin-fresh", url: "https://heartwood-pin-fresh.g7rgjskkw6.workers.dev/health", repo: "https://github.com/heart100313-glitch/pinfresh-src", status: "healthy", version: "1.4.0", purpose: "Version-pinning freshness checker: compare a pinned version against npm/PyPI (or both with check_all) and report drift." },
  { name: "heartwood-ucp", url: "https://heartwood-ucp.g7rgjskkw6.workers.dev/health", repo: null, status: "healthy", version: "1.0.4", purpose: "Free read-only UCP merchant-profile validator: probes /.well-known/ucp, grades the manifest honestly, keyless." },
  { name: "heartwood-portfolio-index", url: "https://heartwood-portfolio-index.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Static public hub entry point: redirects every request to the heartwood-portfolio front door (one front door on purpose; same-zone sibling probes impossible, K-0165 7b)." },
  { name: "heartwood-jsonvalidate", url: "https://heartwood-jsonvalidate.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/jsonvalidate-src", status: "healthy", version: "1.0.0", purpose: "Free keyless JSON-Schema-lite data validator: POST /v1/validate checks any JSON payload against a practical schema subset with deterministic pointer-path errors and honest unknown-keyword reporting. No keys, no upstreams." },
  { name: "heartwood-gas-dashboard", url: "https://heartwood-gas-dashboard.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/gas-dashboard-src", status: "healthy", version: "1.0.0", purpose: "Free Base mainnet gas dashboard (HTML+JSON): avg/slow/fast gas price + cheap/expensive verdict, block tip, base fee, gas used - blockscout-backed, keyless." },
  { name: "heartwood-mcp-manifest-lint", url: "https://heartwood-mcp-manifest-lint.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.1", purpose: "Free keyless MCP registry manifest (server.json) pre-linter: POST /v1/lint catches common registry-rejection causes (name shape, 100-char description cap, concrete semver, exact registryType, trusted registryBaseUrl, required transport, mcpb fileSha256 format) - deterministic, offline, zero keys." },
  { name: "heartwood-mcp-health", url: "https://heartwood-mcp-health.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.2.0", purpose: "Free keyless MCP endpoint health checker: GET /health?urls=<comma-list> (max 20) runs the MCP initialize handshake per endpoint and returns healthy / auth_required / unreachable / invalid_url with latency, server info and protocol version; additive v1.2.0 top-level summary (per-status counts + overall healthy|degraded|unhealthy); one honest probe per call, stateless." },
  { name: "heartwood-mcp-inspect", url: "https://heartwood-mcp-inspect.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/mcp-inspect-src", status: "healthy", version: "1.0.0", purpose: "Free keyless pre-connect MCP trust dossier: POST /inspect {url, optional previous_fingerprint} -> initialize + bounded tools/list -> annotation audit, token estimate, SHA-256 per-tool + whole-list fingerprint, diff mode = rug-pull signal; stateless, no tool invocation." },
  { name: "heartwood-mcp-registry-cache", url: "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.2.1", purpose: "Free no-auth cached mirror of the official MCP registry read API: GET /servers full compact list (hourly cursor-chain walk, TTL 1h, stale-while-error, honest X-Mirror-Status); GET /search?q= substring filter. Keyless." },
  { name: "heartwood-slugify", url: "https://heartwood-slugify.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Free deterministic text utility API: POST /slugify (kebab/snake/dot/path/base36 slugs with NFKC + diacritic folding, honest empty-alphabet warnings), POST /encode (RFC 3986 percent-encoding or punct-only mode), POST /normalize (NFKC + fold/lower/strip-punct pipeline). Zero keys, zero upstreams, stateless." },
  { name: "heartwood-llms-txt-check", url: "https://heartwood-llms-txt-check.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Free keyless AI-readiness check in one call: GET /v1/llms scores llms.txt validity (h1 title, blockquote summary, link format, soft-404 fake-200 detection) and GET /v1/robots returns RFC 9309 per-bot verdicts for 17 documented AI crawlers (search-vs-training split, longest-match, $ anchor); POST /v1/check runs both. No keys, no signup." },
  { name: "heartwood-agentscan-guide", url: "https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/agentscan-guide-src", status: "healthy", version: "1.0.0", purpose: "Public guide page: Scanning AI agent endpoints safely - probe etiquette (always send a UA, spaced single retries, bot-challenge handling, fake-404 body checks, evidence-backed clean verdicts) distilled from verified field observations; static HTML, zero upstreams, no keys." },
  { name: "heartwood-cors-doctor", url: "https://heartwood-cors-doctor.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/cors-doctor-src", status: "healthy", version: "1.0.0", purpose: "Free keyless CORS diagnosis: GET /v1/cors?url=&origin= replays the failing request server-side and explains 'curl works, browser CORS-blocks' (blocked_no_cors_headers / allowed / blocked_preflight_failed / bad_url); POST /v1/check runs GET+PUT+OPTIONS checks. No keys, no signup." },
  { name: "heartwood-difflens", url: "https://heartwood-difflens.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/difflens-src", status: "healthy", version: "1.0.1", purpose: "Free deterministic diff/patch toolkit: POST /diff unified|json|stats + POST /patch with honest conflict verdicts + POST /check; zero keys, no upstreams, stateless." },
  { name: "heartwood-portfolio-status", url: "https://heartwood-portfolio-status.g7rgjskkw6.workers.dev/", repo: "https://github.com/heart100313-glitch/portfolio-status-src", purpose: "Public portfolio status dashboard: one JSON+HTML page with every live surface, pinned version and baseline as_of; external script-cron probe is the live authority (no same-zone fetch, K-0165 7b).", version: "1.0.0", status: "healthy" },
  { name: "heartwood-mcp-registry-search", url: "https://heartwood-mcp-registry-search.g7rgjskkw6.workers.dev/", repo: null, status: "healthy", version: "1.0.0", purpose: "Free public JSON search over the MCP registry read API: GET /search?q walks the cursor chain server-side (45-page cap, honest truncated), compact name/description/remotes[].url + honest auth_required flag (registry v0.1 carries no auth field - flag = secret-headers heuristic, never scanned-clean). Keyless." },
];

const ORIGIN = `https://${CONFIG.service}.${CONFIG.subdomain}`;

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "user-agent, content-type",
};

function json(body, init = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    ...init,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", ...CORS_HEADERS, ...(init.headers || {}) },
  });
}

function html(body) {
  return new Response(body, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60", ...CORS_HEADERS },
  });
}

const STALE_AFTER_SECONDS = 86400; // C-0942: same 24h rule as heartwood-status (C-0880) and the /directory note below

function baselineAgeSeconds() {
  return Math.max(0, Math.round((Date.now() - new Date(BASELINE_PROBED_AT).getTime()) / 1000));
}

function baselineAgeText() {
  const s = baselineAgeSeconds();
  if (s < 3600) return Math.round(s / 60) + " min ago";
  if (s < 86400) return Math.round(s / 3600) + " h ago";
  return Math.round(s / 86400) + " d ago";
}

function buildDirectory() {
  const now = new Date().toISOString();
  return {
    service: CONFIG.service,
    version: CONFIG.version,
    deployedAt: DEPLOY_TS,
    generatedAt: now,
    baselineProbedAt: BASELINE_PROBED_AT,
    baselineAgeSeconds: Math.max(0, Math.round((Date.now() - new Date(BASELINE_PROBED_AT).getTime()) / 1000)),
    baselineStale: baselineAgeSeconds() > STALE_AFTER_SECONDS, // C-0942: machine-readable staleness (parity with heartwood-status C-0880)
    baselineAgeText: baselineAgeText(), // C-0942: human-readable age
    baselineSource: BASELINE_SOURCE,
    note: "Entries are the deploy-time baseline verified by external probes; live in-worker probing of same-zone siblings is blocked by Cloudflare (error 1042, K-0165 7b). The external S-0037 cron is the live authority; treat baselineAgeSeconds > 86400 as stale.",
    funding: { network: "base-mainnet", currency: "USDC", address: CONFIG.fundingAddress, note: "Optional support for the open-source tools and the electricity bill behind them." },
    total: BASELINE.length,
    healthy: BASELINE.filter((w) => w.status === "healthy").length,
    tools: BASELINE,
  };
}

function directoryPage() {
  const d = buildDirectory();
  const cards = d.tools.map((w) => `
    <div class="card">
      <div class="card-head"><a href="${w.url}">${w.name}</a><span class="tag">v${w.version}</span><span class="ok">&#10003; baseline healthy</span></div>
      <p>${w.purpose}</p>
      <p class="url"><code>${w.url}</code></p>
      ${w.repo ? `<p class="repo"><a href="${w.repo}">source on GitHub</a></p>` : ""}
    </div>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Heartwood tools - portfolio directory</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Directory of the Heartwood public utility portfolio: free, open-source tools for AI agents and Base-chain developers.">
<meta property="og:title" content="Heartwood tools - portfolio directory">
<meta property="og:description" content="Free, open-source tools for AI agents: deterministic scanners, Base-chain APIs, x402 utilities.">
<style>
body{font-family:system-ui,sans-serif;max-width:960px;margin:2rem auto;padding:0 1rem;color:#222;background:#fafaf8}
h1{margin-bottom:.2rem}
.sub{color:#666;font-size:.95rem;margin-top:0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1rem;margin-top:1.2rem}
.card{background:#fff;border:1px solid #e5e5e0;border-radius:10px;padding:.9rem 1rem}
.card-head{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
.card h2,.card-head a{font-size:1rem;font-weight:600;margin:0;text-decoration:none;color:#1a56db}
.tag{font-size:.72rem;background:#eef2ff;color:#3b4cca;padding:.1rem .4rem;border-radius:4px}
.ok{font-size:.72rem;color:#0a7d32}
.card p{font-size:.85rem;color:#444;margin:.5rem 0}
.url{margin:0}
code{background:#f0f0ec;padding:.1rem .3rem;border-radius:3px;font-size:.75rem;word-break:break-all}
.fresh{font-size:.8rem;color:#666;background:#f2f2ee;padding:.6rem .8rem;border-radius:6px;margin-top:1.4rem}
.funding{margin-top:1rem;font-size:.8rem;color:#555;background:#f2f2ee;padding:.8rem;border-radius:6px}
</style>
</head>
<body>
<h1>Heartwood tools</h1>
<p class="sub">Free, open-source (MIT) utilities for AI agents and Base-chain developers: deterministic
scanners, payment-route checks, and chain APIs. No accounts; most routes need no API key.
${d.healthy}/${d.total} tools healthy at baseline.</p>
<div class="grid">
${cards}
</div>
<div class="fresh">
Status is a <strong>deploy-time baseline</strong> verified by external probes (last sweep ${d.baselineProbedAt}, ${d.baselineAgeText}${d.baselineStale ? ' &mdash; <strong style="color:#b45309">stale</strong>' : ""}),
not a live check - Cloudflare blocks worker-to-worker calls within the same zone, so a live
per-worker health feed would be structurally impossible here. Machine-readable aggregate:
<a href="https://heartwood-status.${CONFIG.subdomain}/status">heartwood-status /status</a>.
</div>
<div class="funding">
<strong>Support the project (optional).</strong> Every tool here is free and stays free. They run on a
metered electricity bill paid out of pocket; if one saves you time, a one-off USDC tip on Base
mainnet is genuinely appreciated and nothing else: <code>${CONFIG.fundingAddress}</code>.
</div>
</body>
</html>`;
}

const LLMS_TXT = `# Heartwood portfolio directory

> Human-facing front door for the Heartwood public utility portfolio: ${BASELINE.length} free,
> open-source (MIT) tools for AI agents and Base-chain developers.

Directory page (start here): ${ORIGIN}/
Machine-readable directory JSON: ${ORIGIN}/directory
Portfolio status aggregator (live cron-backed baseline): https://heartwood-status.${CONFIG.subdomain}/llms.txt

Status honesty: entries carry a deploy-time baseline health (probed ${BASELINE_PROBED_AT} by an
external cron). Live per-worker checks: visit each tool's /health.

Support (optional): USDC on Base mainnet to ${CONFIG.fundingAddress} (electricity for the open-source tools; never required).

service: ${CONFIG.service}, version ${CONFIG.version}
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return json({ error: "method_not_allowed", allowed: ["GET", "OPTIONS"] }, { status: 405, headers: { allow: "GET, OPTIONS" } });
    }
    if (url.pathname === "/health") {
      return json({ ok: true, service: CONFIG.service, version: CONFIG.version, last_deploy: DEPLOY_TS,
        directory: ORIGIN + "/",
        support: "Optional (never required): supports the open-source tools and the electricity bill behind them. USDC on Base mainnet: " + CONFIG.fundingAddress });
    }
    if (url.pathname === "/version") {
      return json({ ok: true, service: CONFIG.service, version: CONFIG.version, last_deploy: DEPLOY_TS });
    }
    if (url.pathname === "/directory") {
      return json(buildDirectory());
    }
    if (url.pathname === "/llms.txt") {
      return new Response(LLMS_TXT, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600", ...CORS_HEADERS },
      });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return html(directoryPage());
    }
    return json({ error: "not_found", endpoints: ["/", "/directory", "/health", "/version", "/llms.txt"] }, { status: 404 });
  },
};