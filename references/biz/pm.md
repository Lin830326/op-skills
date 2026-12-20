# Reference: Product Management & PRD Specification Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Build something users actually stick with | `JTBD (Jobs to be Done)`, `Time-to-Value (TTV)`, `Aha Moment`, `Hook Model`, `Activation Funnel` | No wish-list feature dumps disconnected from concrete user scenarios |
| Keep scope tight and ship fast | `MVP Scope Cut`, `Walking Skeleton`, `Kano Model`, `One-Way vs. Two-Way Door` | Never smuggle Phase-2 nice-to-haves into the MVP milestone |
| Prove whether it actually worked | `North Star Metric`, `Leading vs. Lagging Indicators`, `Guardrail Metric`, `Counterfactual` | Never judge success by vanity metrics (cumulative signups, raw pageviews) |
| Write airtight specs without ambiguity | `User Story + Gherkin Acceptance Criteria`, `Explicit Non-Goals`, `Edge Case Matrix`, `State Transition` | Never write untestable specs like "system should show a friendly message" |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single feature / compact PRD → 3-Way Racing**:
  - **Route A (2-Week Riskiest-Assumption MVP)**: Strip all non-essentials to validate the scariest hypothesis fast.
  - **Route B (TTV Conversion Optimizer)**: Obsessively compress time from landing to first Aha Moment.
  - **Route C (Retention Flywheel)**: Build data gravity, collaboration loops, or habit triggers for long-term moat.
  Compare build time, risk, and ceiling, then output the complete spec for the winning route.
- **New product line strategy → 3-Second Menu**: Ask 1 question confirming primary goal (market validation / monetization / retention).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Explicit Non-Goals**: Name at least 3 things deliberately excluded from this release (and why) to stop scope creep.
2. **Dual Red-Team Interrogation**:
   - **Skeptical Engineer**: Catch 3 undefined edge states (offline, role change mid-session, concurrency conflict, empty state) and patch the spec.
   - **Thrifty Executive**: Answer "Why is this worth 2 weeks of team time?" with quantified hypotheses and guardrail metrics.
3. **Binary Testability Audit**: Verify every acceptance criterion maps cleanly to pass/fail `Given / When / Then` checks.
