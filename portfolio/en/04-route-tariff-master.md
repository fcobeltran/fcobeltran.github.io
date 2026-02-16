# Route tariff master reused by quoting

**Context**  
Existing logistics ERP where routes and pricing parameters (km, base values, etc.) were entered manually in quoting, creating variability and long cycle times.

**Problem**  
No reusable route tariff master existed; every quote required re-entering data, increasing error risk and lack of standardization.

**Constraints**  
- Coexist with already-loaded tariffs without breaking history.  
- Reuse the master in the current quoting flow with minimal UX change.  
- QA with seed data and calc validation before release.

**Approach**  
- Built a route tariff master with key params (e.g., km, base value, adjustments) referenced by quoting.  
- Adjusted calculation logic to query the master first and ask the user for minimal inputs.  
- Added visibility of the applied tariff/version for traceability.

**What I delivered**  
- Route tariff catalog/master with configurable fields.  
- Quoting integration to autocomplete from the master and reduce manual entry.  
- UI messages showing which tariff/version was used.

**Quality & Risk Management**  
- Calculation tests comparing manual vs. master-driven results.  
- QA review with seed cases and frequent routes; flag to enable by user segments.  
- Rollback path to manual entry if deviations were detected.

**Outcome**  
Faster, more consistent quotes, fewer typing errors, standardized route pricing.

**Skills demonstrated**  
Catalog normalization in existing systems, incremental integration, calculation regression testing, tariff traceability.
