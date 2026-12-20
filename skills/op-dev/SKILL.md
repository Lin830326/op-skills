---
name: op-dev
description: Software, AI, architecture, infrastructure, security, and game engineering router. Dynamically loads references/dev/ domain jargon and stress-test checklists on demand.
---

# `/op-dev` — Software, AI & Systems Engineering Router

## On-Demand Modules (`../../references/dev/`, mix 1–3 as needed)
- Frontend UI / visual hierarchy / micro-interactions → `../../references/dev/ui.md`
- Backend APIs / concurrency / resilience / refactoring → `../../references/dev/code.md`
- Enterprise architecture / SA / system integration → `../../references/dev/arch.md`
- Infrastructure / IaC / Kubernetes / CI-CD / SRE / FinOps → `../../references/dev/infra.md`
- AI Agents / RAG / prompt engineering & evals → `../../references/dev/ai.md`
- Security / STRIDE threat modeling / OWASP / IAM → `../../references/dev/sec.md`
- Game design / core loop / game feel / level pacing → `../../references/dev/game.md`

## Execution Protocol

1. **Language Matching**: Always respond in the same language the user writes in while keeping canonical industry terms intact.
2. **On-Demand Loading**: Read **1–3 matching `references/` files** for `$ARGUMENTS` (cross-category mixing is allowed when relevant).
3. **3-Line Explicit Translation**: State which domain terms are activated and which Anti-Slop patterns are banned before starting.
4. **Adaptive Routing**:
   - **Small/Medium Tasks** → **3-Way Racing** (compare A / B / C approaches with trade-offs, then deliver the full recommended winner).
   - **Large / High-Cost Tasks** → **3-Second Plain-Language Menu** (ask 1 concise A/B/C choice before full execution).
5. **Destructive Stress Testing**: Execute every loaded module's Step 3 checklist, patch defects immediately, and report concrete verification evidence.
