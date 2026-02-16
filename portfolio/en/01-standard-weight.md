# Standard Weight applied across quote → invoice

**Context**  
Existing logistics/ERP where billing depends on weight declared by customers and must stay consistent from quote through final invoice.

**Problem**  
When actual weight was low, margin eroded and disputes appeared: teams used different minimum weights or billed with the real weight. A standard (minimum billable) weight had to be applied uniformly in the flow.

**Constraints**  
- Rule had to coexist with current tariffs without breaking history.  
- Same logic in quoting and invoicing to avoid deltas.  
- No sensitive data exposure; changes rolled out in controlled QA.

**Approach**  
- Added a normalization step: if real weight < profitability threshold, use the configured standard weight.  
- Aligned quote UI and invoicing process to reuse the same calc function.  
- Documented the decision in internal service contracts to reduce ambiguity for ops/support.

**What I delivered**  
- Parametric standard weight (minimum billable) rule embedded in the shared calculation path for quote and invoice.  
- Validation and user messaging to show which weight was used and why.  
- Audit logs to trace inputs/outputs and resulting weight.

**Quality & Risk Management**  
- Test matrix with weights (below/at/above threshold) and rounding.  
- Feature flag for gradual enablement and fast rollback.  
- QA reviews in a seeded environment against expected values.

**Outcome**  
Margin protected on light shipments, fewer disputes between quote and invoice, clear traceability of the applied rule.

**Skills demonstrated**  
Business rule design, reuse of logic across modules, deterministic testing, flags and traceability.
