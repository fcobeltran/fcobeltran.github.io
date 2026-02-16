# Maintenance module (participation)

**Context**  
Existing ERP that started adding maintenance capabilities: preventives, work orders, and visibility of costs/parts.

**Problem**  
Preventive planning was manual, orders were scattered, and costs/parts weren’t traced in a single flow.

**Constraints**  
- Integrate into the existing model and UI without breaking other modules.  
- Progressive rollout to pilot groups with prior QA.  
- Audit changes to schedules and work order closures.

**Approach**  
- Co-defined entities and flows: assets, preventive plans, work orders, parts, and costs.  
- Helped implement preventive order generation (time/usage-based) and the OT lifecycle (create → assign → execute → close) with basic validations.  
- Added fields to capture parts/costs, keeping consistency with the preventive plan.

**What I delivered**  
- Preventive triggers that create orders by frequency/usage.  
- States and minimal validations for the OT cycle, with clear UI messaging.  
- Capture of costs/parts on the order and basic backlog visibility.

**Quality & Risk Management**  
- QA runs of OT flows (create, assign, close) and scheduled generation without duplicates.  
- Feature flags to enable by pilot and fast rollback.  
- Seed data to validate plans and orders before release.

**Outcome**  
Better preventive planning, higher traceability of orders, and improved visibility of costs/parts in one flow.

**Skills demonstrated**  
Incremental ERP integration, operational flow definition, practical validations, QA collaboration.
