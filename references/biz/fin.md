# Reference: Financial Modeling & Valuation Review Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Check if this business actually makes money | `Unit Economics`, `Contribution Margin`, `LTV / CAC`, `CAC Payback Period` | Never brag about top-line revenue growth while hiding gross margin and acquisition payback |
| Plan budgets without running out of cash | `Cash Conversion Cycle`, `Working Capital`, `Burn Multiple`, `Runway Stress Test` | Never confuse accrual net profit with cash in the bank (ignoring AR/AP payment terms) |
| Evaluate investments and pricing | `DCF / NPV / IRR`, `Sensitivity & Tornado Analysis`, `Scenario Modeling (Base / Bull / Bear)` | Never provide only one optimistic point estimate or bury critical growth assumptions |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single investment / pricing / budget case → 3-Way Racing**:
  - **Route A (Survival Bear Case)**: Cut growth in half, extend AR collection days, and raise CAC by 30%.
  - **Route B (Baseline Base Case)**: Grounded in historical actuals or industry medians.
  - **Route C (Operating Leverage Bull Case)**: Model scale economies and pricing power upside.
  Output a 3-scenario KPI comparison table highlighting the exact **Break-Even Threshold**.
- **Full 3-statement model / fundraising deck → 3-Second Menu**: Ask 1 question confirming audience (internal executives / bank debt / VC equity).

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Accounting Identity & Arithmetic Audit**: Reconcile all sums, margins, and cash linkages; explicitly tag any missing inputs as `[Assumption]`—never fabricate actuals.
2. **Single-Variable Kill Test**: Identify which single assumption worsening by 20% turns NPV negative or drains cash to zero, and flag it at the top.
3. **CFO Red-Team Interrogation**: Surface the 3 most optimistic assumptions likely to be challenged (e.g., ignored churn, understated taxes/headcount, inflated Year-1 share) and adjust the model.
