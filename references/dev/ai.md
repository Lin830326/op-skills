# Reference: AI Agent & RAG Engineering Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Stop hallucinating, cite sources | `Grounding & Citation Enforcement`, `Faithfulness vs. Answer Relevance`, `Abstention Policy (Refuse when unknown)` | Never rely on weak prompts like "please do not hallucinate" |
| Retrieve the right facts accurately | `Hybrid Search (BM25 + Dense Vector)`, `Semantic / Hierarchical Chunking`, `Cross-Encoder Reranking`, `Query Rewriting` | Never blindly slice documents into naive fixed 500-char chunks |
| Keep behavior reliable and safe | `Eval-Driven Development (EDD)`, `Golden Dataset`, `Structured Output (JSON Schema)`, `Deterministic Tool Routing`, `Prompt Injection Guardrails` | Never ship after "vibe checking" only 3 happy-path prompts |
| Make it faster and cheaper | `Model Routing / Cascading`, `Prompt Caching`, `Context Compaction`, `TTFT (Time-to-First-Token)` | Never call frontier reasoning models for trivial classification tasks |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single Agent / RAG / Prompt pipeline → 3-Way Racing**:
  - **Route A (Deterministic Workflow DAG)**: Fixed graph + structured schemas for predictable latency and easy debugging.
  - **Route B (Autonomous Tool-Use Agent)**: ReAct / Plan-and-Execute for open-ended multi-step problem solving.
  - **Route C (Hybrid Router + Reranked RAG)**: Lightweight intent router + hybrid retrieval + cross-encoder rerank + synthesis.
  Compare accuracy, TTFT, and token spend, then deliver the winning architecture and eval spec.
- **Enterprise AI platform → 3-Second Menu**: Ask 1 question confirming top constraint (on-prem privacy / peak accuracy / cost & latency).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Golden Eval Set**: Provide >= 10 test cases spanning happy paths, ambiguous queries, out-of-knowledge abstention checks, conflicting docs, and prompt-injection attacks with pass thresholds.
2. **Failure & Fallback Spec**: Explicitly define graceful degradation for tool errors, empty retrieval, timeouts, and schema parse failures.
3. **Cost & Loop Guardrails**: Estimate per-request token budgets and enforce `max_steps` caps to prevent runaway spending loops.
