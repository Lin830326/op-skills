# Reference: Security Engineering & Threat Modeling Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Find where we could get hacked | `STRIDE Threat Modeling`, `Attack Surface Reduction`, `Trust Boundary Mapping` | Never output generic boilerplate ("use strong passwords and a firewall") |
| Keep code and APIs airtight | `OWASP Top 10 / API Top 10`, `IDOR / BOLA Authorization Checks`, `Parameterized Queries`, `SSRF / CSRF Mitigation` | Never rely on hidden frontend buttons or unverified client-supplied `user_id` parameters |
| Limit damage if breached | `Defense in Depth`, `Least Privilege`, `Short-Lived Credentials & Secret Rotation`, `Incident Response Runbook` | Never use shared root/admin keys or hardcode secrets in source/config files |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single system / feature security audit → 3-Way Racing**:
  - **Route A (Critical Quick-Win Patching)**: Close the top 3 directly exploitable Critical/High vulnerabilities immediately.
  - **Route B (Architectural Defense-in-Depth)**: Redraw trust boundaries, granular RBAC/ABAC, and network segmentation.
  - **Route C (Audit & Compliance Readiness)**: Align immutable audit trails, PII redaction, and ISO 27001 / SOC 2 controls.
  Rank findings by Likelihood × Impact and deliver concrete remediation code or configs.
- **Org-wide security program → 3-Second Menu**: Ask 1 question confirming urgency (upcoming pentest / customer compliance audit / active incident).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Trust-Boundary Probing**: Check every external input, API route, and service hop for BOLA/IDOR, injection, replay, and missing rate limits.
2. **Secret & PII Leak Audit**: Inspect logs, error payloads (never leak stack traces), backups, and caches for accidental credential or PII exposure.
3. **Verifiable Remediation**: Every High/Critical item must include: Exploit Precondition → Impact → Exact Fix → Negative Verification Test.
