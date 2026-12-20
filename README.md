<p>
  <img src="./assets/logo.svg" alt="OP Skills Logo" width="56" height="56" />
</p>

# OP Skills — Cross-Industry "Plain Language → Domain Precision + Stress Test" Agent Skills

**English** ｜ **[繁體中文](./README.zh-TW.md)** ｜ **[简体中文](./README.zh-CN.md)** ｜ **[Live Half-Face Showcase](https://lin830326.github.io/op-skills/)** ｜ **[Contribute Your Industry](./CONTRIBUTING.md)**

> **Not corporate buzzword fluff.**
> OP Skills distills the exact **Domain Precision vocabulary**, **Anti-Slop guardrails**, and **destructive verification checklists** used by senior practitioners across industries into compact 25-line cards—so anyone can speak in plain language while forcing AI to deliver senior-grade work in any language.

---

## See the Difference Immediately (Half-Face Before vs. After)

Generic AI output ("AI slop") usually fails not because models lack intelligence, but because cross-domain users don't know the exact practitioner triggers and failure modes to demand.

Run `npm run preview` to open the **Full-Viewport Half-Face Showcase** (supports **English / 繁體中文 / 简体中文** toggle):
- **3 Full-Bleed Brand Marketing Pages (`/op-dev + /op-growth`)**: Drag the full-height `⇄` divider (or switch `Before / Half-face / After / Play`) across **Kiri Tea** (editorial daylight photography), **Kanso Studio** (monochrome cobalt architectural engraving), and **Monolith OT** (nocturnal optical hardware photography)—comparing raw AI templates against crafted brand pages from the exact same plain-language prompt.

| Plain-Language Prompt | Typical Raw LLM Output (No Skill) | With `/op` (Domain Triggers + Stress Test) |
| :--- | :--- | :--- |
| "Build a sleek interactive page with background switching and safe submit" | Purple neon gradient, dead hover states, rapid clicks submit 5 duplicate orders, 10k-char breaks layout | `Design Tokens`, `State Machine`, `Idempotent Lock`, `WCAG AA` → **survives 5x rapid click, empty state, and 10k-char stress** |
| "Send factory machine data to the cloud without affecting production" | Suggests direct PLC-to-cloud HTTP polling → **safety & data-loss hazard** | `Purdue Model L3.5 DMZ`, `OPC UA Read-Only`, `Edge Store-and-Forward` → **verified against 30-min outage with 0ms PLC jitter** |
| "Check this vendor contract for traps before signing tomorrow" | Vague reminder to "check payment and confidentiality clauses" | `Deemed Acceptance`, `Liability Cap`, `Background IP` → **paste-ready redlines & worst-case exposure** |

---

## Architecture: `1 + 5` Progressive Disclosure

Instead of flooding menus and context windows with dozens of inconsistent skills, OP Skills uses a clean 2-layer architecture:

- **Outer Layer (`skills/`) — Always 6 Entrypoints**: `/op` (universal router) + 5 category routers.
- **Inner Layer (`references/`) — 28 Modular Domain Cards (Single English Source of Truth)**: Loaded strictly on demand (mix 1–3 modules per task). Every router enforces **Language Matching**, so users writing in English, Traditional Chinese, Simplified Chinese, or any language receive native-language outputs backed by canonical domain terms.

| Command | When to Use | Auto-Loaded `references/` Modules (28 Total) |
| :--- | :--- | :--- |
| **`/op`** | Universal router — drop plain language, auto-mix across any category | Routes all 28 modules (+ dynamic fallback for unlisted industries) |
| **`/op-dev`** | Frontend UI, backend APIs, architecture, SRE/K8s, AI Agents, security, games | `ui`, `code`, `arch`, `infra`, `ai`, `sec`, `game` |
| **`/op-data`** | ETL/CDC pipelines, Lakehouse, SQL tuning, BI dashboards, analytics | `etl`, `lake`, `db`, `bi`, `data-analysis` |
| **`/op-biz`** | PRDs, executive decks, finance, ops SOPs, **Manufacturing OT**, **ESG Carbon** | `pm`, `ppt`, `fin`, `ops`, `ot-mfg`, `esg` |
| **`/op-growth`** | Copywriting, short video, e-commerce, brand/PR, art direction, B2B sales, CS | `copy`, `video`, `ecom`, `brand`, `art`, `sales`, `cs` |
| **`/op-org`** | Contract redlining, hiring scorecards & reviews, corporate training | `legal`, `hr`, `edu` |

---

## Quick Start (Developers & Non-Technical Practitioners)

### Option A: Web AI (ChatGPT / Gemini / Claude) — Zero CLI Required
Open any pre-built single-file bundle inside [`dist/web-prompts/`](./dist/web-prompts/) (e.g., `op-biz-web-prompt.md`, `op-dev-web-prompt.md`) and paste it into **Claude Projects**, **Gemini Gems**, or **Custom GPTs**.

### Option B: Agentic Coding Tools (Antigravity / Claude Code / Cursor / Codex)
- **Antigravity Plugin**: Place this repo in `~/.gemini/config/plugins/op-skills/` (`plugin.json` passes `agy plugin validate --strict`).
- **Standard Agent Skills (`SKILL.md`)**: Use `skills/` and `references/` together.
- **Legacy `.claude/commands/`**: Run `npm run build` and copy `dist/claude-commands/` into `.claude/`.

### Local Preview & Validation
```bash
npm run lint      # Verify all 28 cards (3-step structure, line budget, zero orphan routes)
npm run build     # Rebuild web single-file prompts, legacy commands & showcase catalog
npm run preview   # Launch the interactive Half-Face Showcase on http://127.0.0.1:4173
```

---

## Call for Industry Practitioners (No Git Required)

90% of open-source AI skills only cover software coding. We are actively expanding into **construction & MEP engineering, architecture, supply chain, healthcare/biotech, accounting/tax, hospitality, and logistics**:

- **Don't use Git?** Submit your industry's jargon and rookie traps in 3 minutes via our **[GitHub Issue Form](../../issues/new/choose)**.
- **Developer?** Add a 25-line card under `references/`, register it in `skills/`, pass `npm run lint && npm run build`, and open a PR. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT License](./LICENSE)
