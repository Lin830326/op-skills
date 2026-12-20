# Reference: Data Lake & Lakehouse Architecture Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Store everything without making a swamp | `Medallion Architecture (Bronze / Silver / Gold)`, `Open Table Format (Apache Iceberg / Delta Lake)`, `Unified Catalog (Polaris / Unity)` | Never dump raw unpartitioned files with zero metadata into object storage (Data Swamp) |
| Cheap storage with warehouse query speed | `Columnar Storage (Parquet + ZSTD)`, `Partition Pruning`, `Hidden Partitioning`, `Z-Order / Liquid Clustering`, `Small File Compaction` | Never emit thousands of 10KB small files per minute; never omit `VACUUM` / snapshot expiration |
| Share across teams with strict access | `RBAC / ABAC`, `Row-Level Security (RLS)`, `Column-Level Masking (PII)`, `End-to-End Lineage`, `Data Mesh Ownership` | Never duplicate physical tables per team to fake access control |
| Ready for AI and multimodal workloads | `Multimodal Lakehouse`, `Feature Store`, `Time Travel (Reproducible Training Snapshots)` | Never train or evaluate AI models directly on unversioned mutable tables |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single Lakehouse layer / storage optimization → 3-Way Racing**:
  - **Route A (Open Lean Lakehouse)**: Object Storage + Apache Iceberg + DuckDB/Trino (zero vendor lock-in, ultra-low cost).
  - **Route B (Unified Enterprise Governance)**: Central Catalog + fine-grained RLS/CLS masking + lineage for multi-BU compliance.
  - **Route C (AI-Ready Multimodal Lakehouse)**: Structured tables + unstructured files/vectors with Time Travel snapshot pinning.
  Compare storage/compute TCO, governance granularity, and lock-in risk, then output layering standards and maintenance schedules.
- **Group-wide Data Lake proposal → 3-Second Menu**: Ask 1 question confirming primary goal (unify silos / cut warehouse licensing / build enterprise AI data foundation).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Small-File & Cost Check**: Target 128MB–512MB files; specify schedules and retention windows for `Compaction`, `Manifest Rewrite`, and `Expire Snapshots / Vacuum`.
2. **Partition Pruning Proof**: Verify top 5 hot queries avoid full scans and avoid high-cardinality over-partitioning (e.g., partitioning by `user_id`).
3. **Security & Recovery Check**: Confirm PII/financial masking in Silver/Gold and verify `<5 min` rollback from accidental delete/overwrite via `Time Travel`.
