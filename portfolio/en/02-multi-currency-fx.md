# Multi-currency conversion with per-period policy

**Context**  
Existing ERP flows can receive amounts in multiple currencies; the system operates mainly in CLP but tariffs, costs, or orders may arrive in other currencies.

**Problem**  
Any non-CLP amount needed conversion. Different scenarios required per-period policies (e.g., pick min or max rate) to keep quote, operations, and invoicing aligned. Without a clear rule, discrepancies and rework appeared.

**Constraints**  
- Don’t expose providers or rate credentials.  
- Apply the same conversion across the flow (quote → ops → invoice).  
- QA in a controlled environment to validate rounding and period policies.

**Approach**  
- Added a conversion layer that detects non-CLP amounts and selects the rate according to the scenario’s policy (min or max of the defined period).  
- Normalized precision/scale handling to avoid rounding drift.  
- Documented when to use min vs. max and how to record the applied rate.

**What I delivered**  
- Reusable conversion used by quote, ops, and invoicing with per-policy (min/max) selection.  
- Explicit fields to store original amount, currency, applied rate, and CLP result.  
- UI messaging and logs to audit which policy was applied.

**Quality & Risk Management**  
- Conversion test cases covering min/max and rounding edges.  
- Rate freshness validation in QA before promoting.  
- Activation flag and fast rollback to previous logic if deviations appeared.

**Outcome**  
Consistent financial flows, fewer discrepancies and reprocessing, less noise in reconciliation.

**Skills demonstrated**  
Multi-currency design in existing systems, precision handling, financial traceability, scenario-based testing.
