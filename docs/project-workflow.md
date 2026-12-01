# Issue-driven delivery

GitHub issues are the operational backlog. The repository requirements and acceptance files remain the behavioral contract; issues link that contract to a concrete outcome, test plan, dependencies and evidence. The roadmap orders releases without inventing calendar commitments.

Start or link an issue for new work. Keep already authorized work moving; an issue is not an extra permission gate. Use Backlog for uncommitted future scope, Ready for actionable work, In progress while implementing, In review while validating or awaiting acceptance, and Done only after the applicable acceptance and delivery evidence exists. Source-only implementation is not a released feature.

Every PR links its work items and summarizes behavior, meaningful validation and limits. Preserve the existing no-automatic-merge requirement. Experimental preview publication is distinct from accepted production release. Record source commit, CI run, deployment status, live version and mobile play URL in the release issue. Close issues when their own acceptance criteria are satisfied; do not close historical issues merely because a similar feature exists.

Priorities: P0 blocks the current release, P1 is core work for its target release, P2 is a proposed improvement. Dependencies belong in issue bodies and the roadmap. Do not put an unverified feature into Done, assign speculative dates, or quietly expand a future discovery issue into approved gameplay changes.

The idempotent setup plan is docs/project/roadmap-plan.json. Stable roadmap markers allow repeatable synchronization without duplicate issues. Existing unrelated issues, labels, projects and milestones are preserved.

## Recovery authority note

The setup registry is preserved historical input, not the live execution state. Use the checkpoint, canonical DAG and linked node classifications before any synchronization. Current ProjectV2 existence/access is not established; the saved attempt failed. Do not rerun mutation scripts from stale stages or duplicate issues as part of routine recovery.
