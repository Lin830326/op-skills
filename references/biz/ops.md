# Reference: Operations Redesign & SOP Optimization Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Speed up throughput, stop bottlenecks | `Theory of Constraints`, `Value Stream Mapping`, `Cycle Time vs. Lead Time`, `WIP Limit` | Never waste effort optimizing non-bottleneck steps that add zero total throughput |
| Stop relying on human memory | `Poka-Yoke (Mistake-Proofing)`, `Checklist Manifesto`, `Single Source of Truth`, `Exception Escalation Path` | Never write useless slogans like "staff should double-check carefully" |
| Clarify ownership, stop finger-pointing | `RACI Matrix (Single Accountable)`, `SLA / OLA`, `Handoff Contract` | Never assign two `A` owners to one step (meaning nobody owns it) or omit clear time limits |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single SOP / cross-team workflow → 3-Way Racing**:
  - **Route A (Radical Simplification)**: Cut 40% of redundant sign-offs and wait states via post-hoc sampling.
  - **Route B (Automated Poka-Yoke)**: Eliminate human error with locked templates, form validation, and auto-alerts.
  - **Route C (Modular Scalable SOP)**: Standardized playbooks + SLAs so a Day-1 hire can execute reliably.
  Select the highest-ROI redesign and output the full SOP with RACI, handoff checks, and exception paths.
- **Company-wide operations overhaul → 3-Second Menu**: Ask 1 question locking primary goal (cut lead time / cut defect rate / cut key-person dependency).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Day-1 New Hire Blind Test**: Rewrite every vague phrase ("handle as appropriate", "notify relevant people") into exact conditions, named roles, and triggers.
2. **5x Surge & Absence Stress**: Trace 3 disruptions (key owner on leave, 5x order spike, incomplete upstream handoff) and verify built-in backup/escalation paths prevent deadlock.
3. **Single-Accountable Check**: Audit every RACI row to guarantee one and only one `A (Accountable)` per step.
