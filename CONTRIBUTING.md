# Contributing to OP Skills

Our goal is simple: **distill senior practitioners' domain vocabulary, Anti-Slop guardrails, and verifiable stress tests from every industry into compact 25-line cards**—so anyone can speak in plain language and get expert-level AI output.

Whether you write code or work on a factory floor, construction site, clinic, or legal desk, your domain knowledge is welcome here.

---

## Option 1: Non-Technical Contributors (3-Minute Form, Zero Git)

1. Open **[Issues → New Issue](../../issues/new/choose)**.
2. Choose **Submit Your Industry Jargon (English / 中文)**.
3. Answer 3 plain questions:
   - What vague phrases do clients or managers usually say?
   - What exact practitioner terms do veterans use to solve them?
   - What are the top 3 rookie/AI traps and hard verification tests?
4. Maintainers will format it into a standard 25-line English card, wire it into the router, and credit you in the release notes.

---

## Option 2: Developers (30-Second Pull Request)

### 1. Add a 25-Line Card under `references/<category>/<domain>.md`
Keep every card in **English** (so all global agents share one clean source of truth while responding in the user's native language via Language Matching):

```markdown
# Reference: <Industry / Domain Name> Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| <Vague request 1> | `Term A`, `Term B`, `Framework C` | Never <concrete rookie/AI mistake> |
| <Vague request 2> | `Term D`, `Term E` | Never <concrete mistake> |
| <Vague request 3> | `Term F`, `Term G` | Never <concrete mistake> |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Small/Medium task → 3-Way Racing**: Route A / Route B / Route C with clear trade-offs.
- **Large / High-Cost task → 3-Second Menu**: 1 plain-language A/B/C choice before executing.

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **<Extreme test 1>**: <Binary pass/fail check, no vague adjectives>
2. **<Extreme test 2>**: <Binary pass/fail check>
3. **<Extreme test 3>**: <Binary pass/fail check>
```

### 2. Register in Both Routers (Keep Outer Menu Fixed at 1 + 5)
- Add 1 routing line in `skills/op/SKILL.md`.
- Add 1 module line in `skills/op-<category>/SKILL.md`.

### 3. Run Local Checks
```bash
npm run lint
npm run build
```

---

## Quality Bar (Review Gate)
1. **Zero Corporate Fluff**: No empty words ("empower, optimize, elevate, seamless"). Use real domain terms (`Purdue Model`, `Deemed Acceptance`, `Cpk >= 1.33`).
2. **Verifiable Stress Tests**: Replace "ensure stability" with "simulate a 30-min WAN outage and verify zero dropped records with 0ms PLC loop impact."
3. **Concise by Design**: Target **20–45 lines** so agents can mix 3 industries in one prompt without context bloat.
