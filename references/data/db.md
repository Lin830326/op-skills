# Reference: Database Design & SQL Performance Tuning Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Queries are slow and spiking CPU | `EXPLAIN ANALYZE Execution Plan`, `Composite Index (ESR: Equality-Sort-Range)`, `Covering Index`, `Sargable Query` | Never wrap indexed columns in functions (e.g., `DATE(created_at)`) in `WHERE`; never blindly index every column individually |
| Design tables that scale cleanly | `OLTP (3NF) vs. OLAP (Denormalized)`, `Time-Based Partitioning`, `Keyset / Cursor Pagination`, `Hot/Cold Archiving` | Never use `OFFSET 100000` for deep pagination; never dump unbounded JSON blobs into hot-updated rows |
| Prevent deadlocks and lost updates | `MVCC & Isolation Level`, `Optimistic vs. Pessimistic Locking`, `Consistent Lock Ordering`, `Connection Pooling (PgBouncer)` | Never make external HTTP calls inside an open database transaction holding locks |
| Migrate live tables without downtime | `Expand-and-Contract Pattern`, `Online DDL / CREATE INDEX CONCURRENTLY`, `Lock Timeout Guard` | Never run table-locking `ALTER TABLE` statements directly on multi-million-row live tables |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single schema / slow query tune → 3-Way Racing**:
  - **Route A (Zero-Refactor Quick Win)**: Rewrite queries to be sargable and add ESR/covering indexes for immediate 10x speedup.
  - **Route B (Structural Scale-Up)**: Partitioning, cursor pagination, and cold archiving for 10x+ data growth.
  - **Route C (Read/Write Decoupling)**: Materialized views / pre-aggregates + read replicas to protect the primary.
  Compare write amplification, disk overhead, and rollout risk, then deliver exact DDL and rewritten SQL.
- **Database sharding or engine migration → 3-Second Menu**: Ask 1 question confirming primary bottleneck (write lock contention / heavy analytics / single-node ceiling).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **10M-Row Plan Estimate**: Confirm hot queries avoid `Seq Scan` and temp disk spills, and quantify write-amplification cost of new indexes.
2. **Lock & Concurrency Safety**: Verify migrations enforce `lock_timeout` and `CONCURRENTLY` (where supported), and concurrent updates prevent deadlocks and lost updates.
3. **Verification Commands**: Provide copy-paste `EXPLAIN (ANALYZE, BUFFERS)` verification steps plus safe rollback DDL.
