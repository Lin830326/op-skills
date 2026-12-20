# Reference: Enterprise & Solutions Architecture (SA) Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Draw the architecture clearly | `C4 Model (Context/Container/Component)`, `ADR (Architecture Decision Record)`, `Bounded Context`, `Data Lineage` | No vague box-and-arrow diagrams missing protocols, ownership, or data direction |
| Don't let one failure take everything down | `Blast Radius`, `Bulkhead Isolation`, `RTO / RPO`, `Active-Active vs. Active-Passive` | Never ignore single points of failure (SPOF) or real cross-region recovery times |
| Upgrade legacy without downtime | `Strangler Fig Pattern`, `Anti-Corruption Layer (ACL)`, `Dual-Write & Shadow Traffic` | Never propose a risky "Big Bang Rewrite" with full cutover downtime |
| Stay compliant and cost-controlled | `Zero Trust`, `Data Residency & PII Masking`, `FinOps / 3-Year TCO`, `Vendor Lock-in Mitigation` | Never present an idealized cloud diagram without a 3-year license and egress bill |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single solution / integration design → 3-Way Racing**:
  - **Route A (Pragmatic Incremental Integration)**: Wrap legacy systems with an ACL and standard APIs for fastest business value.
  - **Route B (Hub-and-Spoke Platform)**: Central API gateway, governance guardrails, and shared data contracts across teams.
  - **Route C (Cloud-Native High Availability)**: Multi-AZ/multi-region resilience, event bus decoupling, and elastic scaling.
  Score options across TCO, RTO/RPO, ops skill bar, and migration risk, then output the winning ADR.
- **Enterprise-wide transformation → 3-Second Menu**: Ask 1 question confirming the primary bottleneck (legacy debt / compliance / data silos).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Failure Mode Analysis**: Walk through 3 disasters (primary DB outage, 10x external gateway latency, credential leak) and verify isolation plus realistic RTO/RPO.
2. **Day-2 Ops & TCO Audit**: State required headcount, alert SLOs, and bill-spike traps (egress traffic, cross-AZ transfer, LLM tokens).
3. **Architecture Board Defense**: Explicitly document in ADR format why the other 2 options were rejected and what condition would trigger revisiting this decision.
