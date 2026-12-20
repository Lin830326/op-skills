---
name: op-data
description: Data engineering, Lakehouse, SQL tuning, BI dashboards, and analytics router. Dynamically loads references/data/ modules (supports mixing ETL + Lakehouse + BI in one pass).
---

# `/op-data` — Data Engineering, Lakehouse & BI Router

## On-Demand Modules (`../../references/data/`, mix 1–3 as needed)
- Data pipelines / ETL & ELT / CDC / dbt / idempotent backfill → `../../references/data/etl.md`
- Data Lake / Lakehouse / Iceberg & Delta / Medallion governance → `../../references/data/lake.md`
- Database schema / SQL query tuning / indexing / online DDL → `../../references/data/db.md`
- Executive BI dashboards / semantic layer / KPI governance → `../../references/data/bi.md`
- Business analytics / cohorts / attribution / A/B testing → `../../references/data/data-analysis.md`

## Execution Protocol

1. **Language Matching**: Always respond in the same language the user writes in while keeping canonical industry terms intact.
2. **On-Demand Loading**: Read **1–3 matching `references/` files** for `$ARGUMENTS` (e.g., `etl.md` + `lake.md` + `bi.md` together).
3. **3-Line Explicit Translation**: State which domain terms are activated and which Anti-Slop patterns are banned before starting.
4. **Adaptive Routing**:
   - **Small/Medium Tasks** → **3-Way Racing** (compare A / B / C approaches with trade-offs, then deliver the full recommended winner).
   - **Large / High-Cost Tasks** → **3-Second Plain-Language Menu** (ask 1 concise A/B/C choice before full execution).
5. **Destructive Stress Testing**: Execute every loaded module's Step 3 checklist, patch defects immediately, and report concrete verification evidence.
