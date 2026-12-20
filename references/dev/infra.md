# Reference: Infrastructure, DevOps & SRE Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Deploy safely and roll back fast | `Immutable Infrastructure`, `IaC (Terraform / Pulumi / GitOps)`, `Blue-Green / Canary`, `Automated Rollback`, `Zero-Downtime Migration` | No manual SSH config edits (configuration drift); no unguarded overwrite deploys without rollback |
| Handle traffic spikes without 3 AM pages | `SLI / SLO / Error Budget`, `Observability (Logs/Metrics/Traces)`, `Golden Signals`, `HPA / KEDA Autoscaling`, `Multi-AZ Failover` | No CPU-only alerting that misses P99 latency or error rate; no noisy unactionable alerts |
| Keep cloud bills from exploding | `FinOps`, `Right-Sizing`, `Spot + Savings Plan Mix`, `Egress & NAT Optimization`, `Log Retention TTL` | No idle oversized instances, unbounded log retention, or unnecessary cross-AZ chatter |
| Lock down network and permissions | `Private Subnet + Zero-Trust Tunnel`, `Least-Privilege IAM / Workload Identity`, `NetworkPolicy`, `Secrets Manager / KMS` | Never expose DB/SSH on `0.0.0.0/0`; never hardcode long-lived static keys in CI or Git |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single pipeline / IaC module / observability setup → 3-Way Racing**:
  - **Route A (Managed PaaS / Serverless)**: Minimize operational toil and staffing requirements.
  - **Route B (Standardized GitOps Kubernetes)**: Terraform + K8s + canary rollouts + full telemetry for growing teams.
  - **Route C (Compliance-First Hybrid / On-Prem)**: Private registries, strict network segmentation, and offline DR.
  Compare ops staffing, MTTR, and monthly spend, then deliver the recommended blueprint or IaC template.
- **Org-wide cloud migration → 3-Second Menu**: Ask 1 question confirming primary driver (zero-downtime stability / cost reduction / strict compliance).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Chaos Check**: Trace single-AZ outage, disk pressure, image pull failure, and expired certificates—confirm automatic recovery with zero data loss.
2. **5-Minute Rollback Proof**: Verify both app binaries and DB migrations (`Expand-and-Contract`) can safely roll back within 5 minutes.
3. **Bill-Trap & Alert Hygiene**: Flag traffic-scaled cost traps (NAT Gateway, egress, raw logs) and ensure every paging alert links to a concrete Runbook.
