# Reference: Manufacturing OT, Yield & Smart Factory Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Stabilize the line and boost yield | `OEE (Availability × Performance × Quality)`, `SPC (Cp/Cpk)`, `FDC (Fault Detection & Classification)`, `8D / Fishbone RCA`, `Six Sigma (DMAIC)` | Never track gross output alone without splitting downtime/changeover/scrap losses; never declare victory without verifying `Cpk` |
| Collect machine data safely without affecting production | `ISA-95 (L0–L4)`, `Purdue Model (IT/OT Segmentation)`, `OPC UA / MQTT Sparkplug B / Modbus`, `Edge Store-and-Forward`, `Predictive Maintenance (PdM)` | Never let cloud/IT services write directly to live PLCs; never deploy bufferless polling that drops telemetry on network blips |
| Prevent safety incidents and massive recalls | `Poka-Yoke (Mistake-Proofing)`, `Forward & Backward Lot Traceability`, `MES / SCADA / PLC Boundaries`, `Alarm Rationalization` | Never permit alarm floods (thousands of ignored alerts/day); never rely on paper logs as the sole traceability record |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single line anomaly / OT telemetry / yield fix → 3-Way Racing**:
  - **Route A (Fast Yield Triage)**: Bottleneck OEE breakdown, SPC/FDC control charts, and 8D root-cause isolation for fastest ROI.
  - **Route B (Secure IT/OT Edge Telemetry)**: Purdue L3.5 DMZ segmentation with read-only OPC UA + local ring buffer pushing via MQTT Sparkplug B.
  - **Route C (Shop-Floor Poka-Yoke & Andon)**: MES lot traceability, hardware interlocks, and tiered Andon escalation.
  Compare line-stop risk, capex, and rollout speed, then output the winning architecture, SOP, and KPI definitions.
- **Plant-wide smart factory roadmap → 3-Second Menu**: Ask 1 question confirming top pain (unplanned downtime / unexplained yield drift / isolated legacy machines).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **30-Minute Outage & Power-Cycle Stress**: Simulate a 30-min WAN disconnect and power restart; verify Edge Store-and-Forward backfills with zero data loss and `0ms` impact on PLC scan loops.
2. **OT Security Isolation Audit**: Confirm strictly unidirectional or DMZ-brokered data flow; L1/L2 controls must never be exposed to corporate IT or public networks.
3. **Alarm Hygiene & 5-Min Traceability**: Verify one sensor glitch cannot trigger an alarm flood, and any finished serial number traces back to raw lot, recipe parameters, and shift within 5 minutes.
