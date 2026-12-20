# Reference: Data Engineering & ETL/ELT Pipeline Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Sync fast without hurting source DB | `CDC (Change Data Capture / Debezium)`, `Incremental Load + Watermark`, `Read Replica Offloading`, `Micro-Batch vs. Streaming` | Never run daily full `SELECT *` dumps on huge tables or scrape the primary OLTP DB at peak hours |
| Safe retries and gap-free backfills | `Idempotent Upsert / MERGE`, `Partition Overwrite`, `Idempotent Backfill`, `At-Least-Once + Deduplication` | Never use blind `APPEND` without dedup; never depend on `NOW()` so historical reruns drift |
| Don't break on dirty data or schema drift | `Data Contract`, `Schema Evolution & Registry`, `Dead Letter Queue (Quarantine Table)`, `Quality Circuit Breaker` | Never silently drop bad rows; never let 1 malformed record crash a 1M-row batch |
| Keep pipelines debuggable | `DAG Orchestration (Airflow / Dagster)`, `dbt Modular Lineage (Staging → Intermediate → Marts)`, `Data Observability` | No 500-line spaghetti SQL files; no cron jobs lacking retry backoff and alert tiers |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single pipeline / sync / dbt model → 3-Way Racing**:
  - **Route A (Lean Batch ELT)**: Incremental ingest to Staging + modular dbt transforms in-warehouse (lowest ops).
  - **Route B (Near-Real-Time CDC Streaming)**: Log-based CDC + Kafka/PubSub + windowed dedup (zero source query load).
  - **Route C (Fault-Tolerant Quarantine Pipeline)**: Strict Data Contracts + DLQ isolation + automated quality gates for messy sources.
  Compare latency, source load, and ops complexity, then deliver DAG layout, incremental SQL, and quality rules.
- **Enterprise data pipeline overhaul → 3-Second Menu**: Ask 1 question confirming primary pain (source DB overload / duplicate & missing rows / frequent upstream schema breaks).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Idempotent Rerun Test**: Run the same batch/date 3 times consecutively and prove row counts, sums, and primary-key uniqueness remain identical.
2. **Dirty-Data & Drift Matrix**: Test new upstream columns, type mutation, `NULL` primary keys, 3-day late-arriving data, and 0-row empty files against DLQ and alert paths.
3. **Mid-Run Crash & Backfill Proof**: Verify recovery from a 70% crash and clean `[start_date, end_date]` historical backfill without polluting adjacent partitions.
