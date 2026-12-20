# Reference: Operational BI Dashboards & Data Marts Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Let executives spot issues instantly | `5-Second Rule`, `KPI Hierarchy (North Star → Drivers → Detail)`, `Pre-Attentive Attributes`, `Drill-Down Path`, `Target / YoY / MoM` | No isolated big numbers without targets or baselines; no >6 charts per page or 3D pie charts |
| Stop departments from arguing over numbers | `Single Source of Truth (SSOT)`, `Semantic Metric Layer`, `Star Schema (Fact vs. Dimension)`, `SCD Type 2` | No hardcoded divergent SQL filters per report; never leave tax/refund/test-order exclusions undefined |
| Keep refreshes fast and accurate | `Medallion Architecture (Bronze/Silver/Gold)`, `Incremental Load + Idempotent Backfill`, `Partitioning & Clustering`, `Data Quality Gates` | No daily full-table scrapes crushing OLTP DBs; never silently drop nulls or duplicate primary keys |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single dashboard / KPI framework / data mart → 3-Way Racing**:
  - **Route A (Executive Cockpit)**: One-screen variance & red/green alert layout built for 10-second decisions.
  - **Route B (Live Ops Monitor)**: High-frequency refresh with funnel/line drill-downs for same-day intervention.
  - **Route C (Self-Service Semantic Mart)**: Standardized Gold tables + locked metric definitions so analysts cannot miscalculate.
  Compare maintenance burden vs. usage cadence, then deliver the metric dictionary, Star Schema, and wireframe spec.
- **Enterprise BI transformation → 3-Second Menu**: Ask 1 question confirming primary pain (conflicting metrics / slow manual Excel / unactionable dashboards).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Metric Conflict Stress Test**: Every core KPI must specify exact formula, numerator/denominator, exclusions, timezone cutoff, and refresh SLA so Finance and Sales match 100%.
2. **Dirty Pipeline Stress Test**: Verify late-arriving data, 2x duplicate job runs (idempotency), and upstream `NULL`/type drift trigger Quality Gates instead of polluting dashboards.
3. **5-Second Actionability Check**: Verify an executive glancing for 5 seconds immediately knows: Are we healthy? Where is the leak? What do I click next?
