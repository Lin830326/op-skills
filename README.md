<p align="center"><img src="docs/assets/op-skills-wordmark.svg" width="268" alt="OP Skills /op"></p>

<p align="center"><strong>Cross-industry domain-precision triggers, Anti-Slop guardrails, and destructive stress-test skills for AI agents.</strong></p>

<p align="center">
  <a href="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml"><img src="https://github.com/Lin830326/op-skills/actions/workflows/lint.yml/badge.svg" alt="Validate OP Skills"></a>
  <a href="https://lin830326.github.io/op-skills/"><img src="https://img.shields.io/badge/showcase-full--bleed%20half--face-c84b14" alt="Live Half-Face Showcase"></a>
  <a href="#progressive-disclosure-architecture"><img src="https://img.shields.io/badge/architecture-1%2B5%20%C2%B7%2028%20modules-0b7285" alt="1+5 Progressive Disclosure · 28 modules"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/deps-0%20runtime%20deps-14643d" alt="Zero runtime dependencies"></a>
  <a href="dist/web-prompts/"><img src="https://img.shields.io/badge/web%20AI-single--file%20prompts-4b5563" alt="Single-file Web Prompts"></a>
  <a href="#license"><img src="https://img.shields.io/badge/license-MIT-16181d" alt="License: MIT"></a>
</p>

<p align="center">
  <a href="#get-started-in-30-seconds"><b>Quickstart</b></a> ·
  <a href="#see-the-difference">Before / After</a> ·
  <a href="#cross-industry-mixing">Cross-industry mixing</a> ·
  <a href="#progressive-disclosure-architecture">1+5 architecture</a> ·
  <a href="#where-it-fits">Where it fits</a> ·
  <a href="#honest-limitations">Limitations</a> ·
  <a href="#ecosystem">Ecosystem</a>
</p>

<div align="center">

**English** · [繁體中文](docs/translations/README.zh-TW.md) · [简体中文](docs/translations/README.zh-CN.md)

</div>

---

> **100% local · Zero runtime dependencies · Single English source of truth · Replies in any language.** Compatible with Antigravity (AGY), Claude Code, Cursor, Codex, and zero-CLI web AI chats (ChatGPT / Gemini / Claude) via auto-built single-file bundles.

**Stop AI agents from returning generic purple-gradient UI slop, unsafe factory PLC polling, or toothless contract advice when you speak in plain language.**

**OP Skills (`/op`)** is a `1 + 5` Progressive Disclosure skill pack that translates plain-language user requests into exact practitioner vocabulary (*Domain Precision* — **not** corporate buzzword fluff), runs 3-way architectural/creative racing, and enforces domain-specific destructive stress tests before delivery.

- **Zero menu bloat (`1 + 5` outer routers, `28` inner cards).** Only 6 commands ever appear in your slash menu (`/op` plus 5 domain routers). Behind them sit 28 compact 25-line vertical modules that load strictly on demand and mix 1–3 industries in one pass (e.g., `/op-dev` + `/op-growth` for editorial marketing pages, or `/op-dev` + `/op-biz` for Purdue-isolated factory OT dashboards).
- **Explicit plain-to-jargon translation & Anti-Slop bans.** Before generating code, copy, or specs, the agent states in <= 3 lines which canonical practitioner terms it activated (e.g., `Purdue Model L3.5 DMZ`, `Deemed Acceptance`, `Quiet Chrome`, `Idempotency-Key`) and which cliché failure patterns are explicitly banned.
- **Adaptive racing + mandatory self-stress testing.** Small/medium tasks run a 3-way A/B/C comparison before delivering the winning production artifact; large high-cost initiatives present a 1-question plain-language menu first. Every loaded module enforces verifiable destructive checks before handoff.
- **Built for both engineers and non-technical industry veterans.** Developers install via `SKILL.md` / Antigravity Plugin; non-technical practitioners paste pre-built bundles from [`dist/web-prompts/`](dist/web-prompts/) directly into web AI chats and can contribute new industries in 3 minutes via our [GitHub Issue Form](https://github.com/Lin830326/op-skills/issues/new/choose).

<p align="center">
  <img src="docs/assets/op-workflow.svg" width="100%" alt="OP Skills 1+5 Progressive Disclosure workflow: Plain Language -> 1+5 Router -> Cross-Domain Mix -> Race and Stress Test">
</p>

---

<a id="see-the-difference"></a>

## See the difference

Same plain-language prompt on both sides — left is raw LLM output (`Without skill`), right is **OP Skills cross-industry mixing**. Click any image to drag the live half-face slider across all 6 full-bleed sites in **[the interactive showcase](https://lin830326.github.io/op-skills/)** (EN / 繁體中文 / 简体中文):

| 01 · Kiri Tea (`/op-dev` + `/op-growth`) | 02 · Kanso Studio (`/op-dev` + `/op-growth`) |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-kiri-tea.jpg" width="100%" alt="Kiri Tea half-face comparison: raw purple AI template vs. warm editorial daylight photography"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-kanso-arch.jpg" width="100%" alt="Kanso Studio half-face comparison: emoji construction template vs. monochrome cobalt architectural engraving"></a> |

| 03 · Monolith OT (`/op-dev` + `/op-biz` + `/op-growth`) | 04 · Aegis Legal (`/op-dev` + `/op-org` + `/op-biz`) |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-monolith-ot.jpg" width="100%" alt="Monolith OT half-face comparison: neon SaaS template vs. matte-black CNC optical hardware photography"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-aegis-legal.jpg" width="100%" alt="Aegis Legal half-face comparison: generic AI lawyer template vs. forest-green marble and ivory bond editorial"></a> |

| 05 · Verdant ESG (`/op-dev` + `/op-data` + `/op-biz`) | 06 · Meridien Finance (`/op-dev` + `/op-biz` + `/op-data`) |
| :---: | :---: |
| <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-verdant-esg.jpg" width="100%" alt="Verdant ESG half-face comparison: greenwashing neon template vs. Nordic glass botanical specimen editorial"></a> | <a href="https://lin830326.github.io/op-skills/"><img src="docs/assets/compare-meridien-fin.jpg" width="100%" alt="Meridien Finance half-face comparison: hypergrowth fintech AI template vs. Swiss matte titanium treasury studio"></a> |

| Plain-language request | Typical raw LLM output (No Skill) | With `/op` (Domain Precision + Stress Test) |
| --- | --- | --- |
| *"Build a calm, high-craft landing page for our cold-brew tea / concrete architecture / optical sensor."* | Purple/cyan hue gradients, glowing blobs, `New ✨` pills, 800-weight shouting headings, fake 10,000+ badges | `World-Tinted Neutral Ramp`, `Quiet Chrome`, `One Bright Hero Moment`, `Weights 400–500`, `Template Swap Test` |
| *"Send factory machine yield data to the cloud without affecting production."* | Direct PLC-to-cloud HTTP polling → **safety & data-loss hazard** | `Purdue Model L3.5 DMZ`, `OPC UA Read-Only`, `Edge Store-and-Forward` → verified against **30-min WAN outage (`0ms` PLC jitter)** |
| *"Check this vendor contract for traps before signing tomorrow."* | Generic reminder to "review payment and confidentiality clauses" | `Deemed Acceptance`, `Limitation of Liability`, `Background vs. Foreground IP` → **paste-ready redlines & worst-case exposure** |
| *"Combine ERP and store orders into one dashboard so Sales and Finance stop arguing."* | Daily full-table dump into MySQL → **duplicate backfills & clashing KPIs** | Auto-mixes `etl` + `lake` + `bi` (`Medallion`, `CDC`, `Semantic Metric Layer`) → **3× idempotent rerun parity** |

See [examples/01-ot-mfg-before-after.md](examples/01-ot-mfg-before-after.md) for a full raw-vs-`/op-biz` transcript you can reproduce directly in your own AI.

---

<a id="cross-industry-mixing"></a>

## Cross-industry mixing: stronger together (`1 + 1 > 3`)

Single-domain prompts hit a ceiling fast because **real-world work rarely stays inside one department**. OP Skills is explicitly designed so `/op` mixes **2–3 vertical jargon cards across different industries in a single pass** — combining their vocabularies and running *every* loaded module's stress tests together:

| Cross-industry combo | Modules mixed automatically | Why combining beats running one skill alone |
| --- | --- | --- |
| **`/op-dev` + `/op-growth`** | `dev/ui` + `growth/art` + `growth/copy` + `growth/brand` | Frontend code alone still ships generic copy and stock visuals; mixing art direction, conversion copy, and UI craft produces the 3 editorial brand pages above in one workflow. |
| **`/op-dev` + `/op-biz`** | `dev/ui` + `dev/sec` + `biz/ot-mfg` | Prevents building a sleek factory dashboard that secretly polls live PLCs over public HTTP — enforces WCAG AA UI **and** Purdue L3.5 DMZ isolation + `OEE`/`Cpk` simultaneously. |
| **`/op-biz` + `/op-org`** | `biz/ppt` + `biz/fin` + `org/legal` | High-stakes budget or vendor proposals arrive conclusion-first (`SCQA`), stress-tested at 60% bear ROI, and pre-armored against `Deemed Acceptance` & liability-cap traps. |
| **`/op-data` + `/op-biz`** | `data/etl` + `data/lake` + `biz/esg` | Turns carbon reporting from an unverified spreadsheet into an idempotent `Medallion` pipeline with full `ISO 14064-1` invoice/factor audit trails ready for 3rd-party assurance. |

---

<a id="progressive-disclosure-architecture"></a>

## `1 + 5` Progressive Disclosure architecture

| Outer command (`skills/`) | When to invoke | On-demand `references/` modules (28 total) |
| --- | --- | --- |
| **`/op`** | Universal router — drop plain language, auto-mix across any category | Routes all 28 modules (+ dynamic fallback for unlisted industries) |
| **`/op-dev`** | Frontend UI craft, backend APIs, architecture, SRE/K8s, AI agents, security, games | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC pipelines, Lakehouse, SQL tuning, BI dashboards, analytics | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRDs, executive decks, finance, ops SOPs, **Manufacturing OT**, **ESG Carbon** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | Copywriting, short video, e-commerce, brand/PR, art direction, B2B sales, CS | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | Contract redlining, hiring scorecards & reviews, corporate training | `legal`, `hr`, `edu` |

Every skill enforces **Language Matching**: `references/` stays in clean single-source English to eliminate translation drift and save tokens, while agents automatically reply in the user's language (English, Traditional Chinese, Simplified Chinese, Japanese, etc.) preserving canonical domain terms.

---

<a id="where-it-fits"></a>

## Where OP Skills fits

| Layer | Project | Primary job |
| --- | --- | --- |
| **Cross-industry domain vocabulary & taste** | **OP Skills** *(this repo)* | Translates plain language across **28 technical & non-technical industries** into practitioner triggers, Anti-Slop bans, and domain stress checklists. |
| **High-stakes staff-engineer coding** | [architect-skill](https://github.com/Lin830326/architect-skill) | Deep single-persona engineering skill (`/architect`) with empirical concurrency benchmarks and Execute-Before-Deliver rigor. |
| **Live browser UI verification** | [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit) | Zero-dependency headless Chromium auditor verifying 22 DOM geometry, occlusion, contrast, reload persistence, and race invariants. |
| **Formal math & policy verification** | [A-Lang Ω](https://github.com/Lin830326/alang) · [State-Loop](https://github.com/Lin830326/state-loop) · [Phycord](https://github.com/Lin830326/phycord) | Z3 SMT proofs, 128-bit fixed-point money math, Merkle crystallized memory, Ed25519 human approval gates, and runtime rollback. |

**Complementary by design:** Use **OP Skills** to eliminate vague prompts and AI slop across any industry (especially UI craft, OT, ESG, legal, copy, BI, and cross-domain mixes), then pair it with **ui-geometry-audit** for live Chromium proof or **A-Lang Ω** when numeric invariants require Z3 mathematical certainty.

---

<a id="get-started-in-30-seconds"></a>

## Get started in 30 seconds

### Option A — Antigravity (AGY) Plugin (recommended)

```bash
git clone https://github.com/Lin830326/op-skills.git ~/.gemini/config/plugins/op-skills
```

Validates cleanly with zero warnings via `agy plugin validate --strict`.

### Option B — Claude Code / Cursor / Codex (`SKILL.md` or Legacy `commands/`)

```bash
# Standard Agent Skills CLI
npx skills add Lin830326/op-skills

# Or generate legacy .claude/commands/ layout locally
git clone https://github.com/Lin830326/op-skills.git && cd op-skills
npm run build   # emits dist/claude-commands/ and dist/web-prompts/
```

### Option C — Web AI Chats (ChatGPT / Gemini / Claude) · Zero CLI

Open any pre-built bundle inside [`dist/web-prompts/`](dist/web-prompts/) (for example `op-dev-web-prompt.md`, `op-biz-web-prompt.md`, or `op-universal-web-prompt.md`) and paste it into **Claude Projects**, **Gemini Gems**, or **Custom GPTs**.

### Local validation & showcase preview

```bash
npm run lint      # Verifies all 28 modules (3-step format, line budget, zero orphan routes)
npm run build     # Rebuilds dist/web-prompts/, dist/claude-commands/, and docs/data/catalog.json
npm run preview   # Opens the full-bleed half-face showcase on http://127.0.0.1:4173
```

---

<a id="repository-layout"></a>

## Repository layout

```text
op-skills/
├── plugin.json                    Antigravity Plugin manifest (logo + 6 outer skills)
├── assets/logo.svg                Minimalist vector plugin icon
├── skills/                        Outer 1+5 routers (always 6 entrypoints, zero menu bloat)
│   ├── op/SKILL.md                Universal cross-domain router + Language Matching rule
│   └── op-{dev,data,biz,growth,org}/SKILL.md
├── references/                    28 compact vertical domain cards (Single English Source of Truth)
│   ├── dev/                       ui, code, arch, infra, ai, sec, game
│   ├── data/                      etl, lake, db, bi, data-analysis
│   ├── biz/                       pm, ppt, fin, ops, ot-mfg, esg
│   ├── growth/                    copy, video, ecom, brand, art, sales, cs
│   └── org/                       legal, hr, edu
├── dist/web-prompts/              Paste-ready single-file bundles for web AI users (no CLI needed)
├── docs/                          GitHub Pages full-bleed half-face showcase (0 deps, EN/繁/简)
│   ├── assets/                    Wordmark SVG, workflow SVG, logo SVG, and 3 editorial hero scenes
│   └── translations/              README.zh-TW.md & README.zh-CN.md
├── examples/                      Reproducible Before vs. After transcripts
├── scripts/                       Zero-dep Node >= 24 lint, bundle, and preview server scripts
└── .github/                       CI lint workflow + 3-minute no-Git Industry Submission Form
```

---

<a id="honest-limitations"></a>

## Honest limitations

- **Cognitive & prompt-layer guidance, not a formal verifier.** OP Skills dramatically raises LLM output precision and removes AI slop, but its Step 3 stress checklists are executed by the agent rather than proven by an SMT solver. For hard financial math, non-bypassable approval gates, or live DOM geometry proof, combine OP Skills with [A-Lang Ω](https://github.com/Lin830326/alang) and [ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit).
- **Legal and regulatory outputs are drafting aids.** Modules such as `org/legal.md` and `biz/esg.md` surface high-risk gaps and structured redlines/checklists, but never replace licensed counsel or accredited ISO 14064 assurance auditors.
- **28 modules are a v1 foundation, not the whole economy.** Physical engineering, construction/MEP supervision, healthcare/biotech, tax accounting, and cold-chain logistics still need practitioner cards — contribute yours in 3 minutes via [Issues → Submit Your Industry Jargon](https://github.com/Lin830326/op-skills/issues/new/choose).

---

<a id="ecosystem"></a>

## Ecosystem

| Project | Role |
| --- | --- |
| **OP Skills (`/op`)** *(this repo)* | `1 + 5` Progressive Disclosure cross-industry jargon, visual craft, and stress-test skill pack (28 vertical modules + zero-CLI web bundles). |
| **[architect-skill](https://github.com/Lin830326/architect-skill)** | Empirically benchmarked Staff Engineer persona skill (`/architect`) with Execute-Before-Deliver verification and optional A-Lang Z3 offloading. |
| **[ui-geometry-audit](https://github.com/Lin830326/ui-geometry-audit)** | Zero-dependency headless Chromium auditor for 22 DOM geometry, occlusion, contrast, reload persistence, and race invariants. |
| **[A-Lang Ω](https://github.com/Lin830326/alang)** | Formal policy language, Z3 verification engine, Merkle crystallized memory (`.alang-cas`), and zero-dep WASM/TS/Py/Go/Rust compiler. |
| **[State-Loop](https://github.com/Lin830326/state-loop)** · **[Phycord](https://github.com/Lin830326/phycord)** | Runtime AI governance kernel (`State over Action`, 1s rollback) and turnkey Go zero-trust approval gate MCP server. |

---

## Learn more

- **Live Showcase**: [Full-Bleed Half-Face Showcase](https://lin830326.github.io/op-skills/) (EN / 繁體中文 / 简体中文)
- **Guides & Examples**: [CONTRIBUTING.md](CONTRIBUTING.md) · [examples/01-ot-mfg-before-after.md](examples/01-ot-mfg-before-after.md) · [Web Prompt Bundles](dist/web-prompts/)
- **Contribute Without Git**: [3-Minute Industry Jargon Submission Form](https://github.com/Lin830326/op-skills/issues/new/choose)
- **Languages**: [English](README.md) · [繁體中文](docs/translations/README.zh-TW.md) · [简体中文](docs/translations/README.zh-CN.md)

<a id="license"></a>

## License

Licensed under the [MIT License](LICENSE). Visual anti-slop craft principles in `references/dev/ui.md` acknowledge [`unslop`](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`, CC BY 4.0).
