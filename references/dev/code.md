# Reference: Backend & Systems Engineering Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Keep it stable, never crash | `Idempotency`, `Circuit Breaker`, `Graceful Degradation`, `Exponential Backoff + Jitter`, `Timeout Budget` | No unbounded external calls without timeouts; no swallowed empty `catch` blocks |
| Make it fast under load | `N+1 Query Elimination`, `Cache-Aside / Read-Through`, `Connection Pooling`, `Backpressure`, `Batching` | No premature micro-optimization without profiling; no unbounded in-memory caches |
| Keep it easy to maintain | `Clean Boundary / Hexagonal`, `Dependency Injection`, `Explicit State Machine`, `Schema-First Contract` | No over-abstraction (5 interface layers for 1 implementation); no global mutable state |
| Keep security tight | `Least Privilege`, `Parameterized Queries`, `Rate Limiting`, `Boundary Input Validation`, `Structured Audit Log` | No string-concatenated SQL; never log secrets, tokens, or raw PII |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single service / API / module → 3-Way Racing**:
  - **Route A (Pragmatic Modular Monolith)**: Minimal dependencies, strict ACID consistency, lowest ops burden.
  - **Route B (Async Event-Driven)**: `Event-Driven` + `Transactional Outbox Pattern` + idempotent consumers.
  - **Route C (Stateless Horizontal Scale)**: Stateless workers + read replicas / edge caching.
  Compare latency, consistency, and maintenance cost, then implement the winning approach directly.
- **Cross-system architecture → 3-Second Menu**: Ask 1 question prioritizing ship speed vs. peak concurrency vs. lowest ops overhead.

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Concurrency & Fault Stress**: Verify 5x duplicate request replay (idempotency), downstream DB/API timeout fallback, and race conditions via row-level or optimistic locking.
2. **Regression Test Coverage**: Add executable unit/integration tests covering nulls, empty collections, negative values, and oversized payloads.
3. **Observability Check**: Confirm critical failure paths emit structured logs with correlation/request IDs and stable error codes.
4. **Verification Evidence**: Attach actual test commands and pass results (or explicit static boundary audit fixes).
