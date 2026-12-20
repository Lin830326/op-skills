# Reference: Data Analysis & Business Insights Pack

## Step 1: Plain Language → Domain Precision Mapping

| Plain Language Request | Domain Precision Terms (OP Triggers) | Anti-Slop Bans |
| :--- | :--- | :--- |
| Find what actually caused the change | `Cohort Analysis`, `Multi-Dimensional Segmentation`, `Funnel Drop-Off`, `Driver Tree` | Never report only top-line averages or totals that hide structural shifts |
| Check if the conclusion is trustworthy | `Simpson's Paradox`, `Statistical Significance`, `Confidence Interval`, `Survivorship Bias`, `Outlier Sensitivity` | Never claim causality from correlation or draw hard conclusions from tiny samples |
| Tell us what action to take next | `Actionable Lever`, `Expected Impact Sizing`, `A/B Test Design (MDE & Sample Size)`, `Counterfactual` | Never end with empty filler like "continue monitoring and optimizing" |

## Step 2: Adaptive Routing (Racing vs. Menu)
- **Single analysis task → 3-Way Racing**:
  - **Route A (Root-Cause Attribution)**: Decompose variance with driver trees and cohorts to pinpoint the true leak.
  - **Route B (Forecast & Sensitivity)**: Build confidence intervals and sensitivity ranges for key drivers.
  - **Route C (Highest-ROI Lever)**: Rank intervention points by expected marginal impact per effort.
  Select the angle with the highest decision value and deliver the complete analysis.
- **Multi-table analytical study → 3-Second Menu**: Ask 1 question confirming the exact business decision this analysis must unlock.

## Step 3: Destructive Stress Tests (Mandatory Before Delivery)
1. **Arithmetic & Reconciliation Audit**: Verify consistent denominators and date windows, check segment sums against totals, and compare median vs. mean for outlier skew.
2. **Simpson's Paradox Check**: Slice by at least 2 key dimensions (e.g., new vs. returning, channel, region) to verify mix-shift isn't reversing the headline trend.
3. **Red-Team Alternative Hypothesis**: For every major claim, propose 1 plausible rival explanation and state how data rules it out or flags uncertainty.
