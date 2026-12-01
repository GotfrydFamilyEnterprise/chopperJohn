# ChopperJohn agent instructions

Start at `docs/project/recovery-checkpoint.md`, then load the relevant work-tree node and its dependencies. Before making changes, read the applicable sections of `docs/specs/requirements.md`, `docs/specs/acceptance.md`, and `docs/specs/implementation-status.md`. Broaden the read when scope or uncertainty requires it; reuse unchanged context. Requirements are authoritative over current code, with later explicit user decisions recorded separately rather than silently assumed.

For a fresh checkout/environment, follow `docs/project/session-bootstrap.md` to acquire the handoff, establish required access and coordinate scoped agents. Before installing dependencies, building, serving or testing, read `docs/quality/build-and-test.md` and the executable configuration files it names. A new prompt explicitly authorizing resumption may lift the checkpoint's feature stop; setup/publication alone does not.

## Nonnegotiable rules
- Do not change legacy Unity `Assets/`, `Library/`, `ProjectSettings/` or the original solution file.
- Preserve Flight School (`docs/index.html`) unless its change is explicitly requested.
- Implement browser game features in separate modules under `docs/js/battlefield/`.
- Each requirement has an ID; reference IDs in code changes, tests and PR summaries.
- Never equate code commit, syntax success, or visual similarity with behavioral correctness.
- Use deterministic game simulation and Playwright tests. Capture screenshots for visual criteria. Execute tests before marking complete.
- Run an independent adversarial review, with a separate review prompt/agent and no reliance on implementer's assertions (see `docs/quality/adversarial-review.md`).
- Work on a branch and create PRs; avoid direct-to-master gameplay implementation. Do not merge without user acceptance.
- For each PR, update implementation status with evidence and known failures.
- Do not invent completed tests or claim that a page is deployed without verifying it.

## Completion gate
A feature is DONE only if its requirements map to executable assertions, relevant tests pass in a real browser, screenshots have been inspected for visual fidelity, and an independent reviewer finds no blocking discrepancies. Anything else is PARTIAL or UNVERIFIED.

## Mobile workflow
User operates Codex Cloud from iPhone. PR links, short test reports, screenshots and clear review steps must be usable on mobile.

## Work DAG tracking

For substantial multi-step work, read and use `.agents/skills/work-dag/SKILL.md`; the user can also invoke `$work-dag` explicitly. Resume existing state at the configured path (default `.work-dag/dag.json`) and keep steps, decisions, outputs, and the cursor current. Initialize only when no state exists, using the actual task and evidence. Commit the state when the plan must persist across tasks. Continue authorized work at routine checkpoints; ask for input when a real decision is needed. Keep all requirement IDs, existing tests, review gates, and acceptance rules above in force. A DAG status does not prove feature completion or deployment.

## Permanent context hygiene

For every subsequent work item:

1. Load its existing work-tree node, linked detail record and actual prerequisites. Use one writer for the canonical state; do not operate preserved branch copies concurrently.
2. Load only necessary instructions, specifications, implementation and evidence. Historical records are optional context, not active orders.
3. Define observable acceptance criteria before implementation, including affected negative cases and release limits.
4. Implement the smallest coherent unit on an issue-specific branch. Split unrelated tactics, UI, configuration and content stories.
5. Validate against those criteria using the change-appropriate checks in `docs/token-efficient-workflow.md`. Never infer a run, review or deployment from intent.
6. Update the node/detail with actual implementation, decisions, affected artifacts and exact validation evidence.
7. Record discoveries, defects, uncertainty and blocked dependencies; use UNKNOWN for missing facts and UNVERIFIED for unestablished claims.
8. Update the recovery checkpoint before proceeding to another item. Preserve WIP and commit a truthful handoff; do not add unrelated files to a feature commit.
9. Remove superseded assumptions from active instructions while retaining referenced historical evidence. Latest accepted scope supersedes older plans, not silently rewritten history.
10. Never mark completion without sufficient verification for that exact scope. Implemented, tested, independently reviewed, merged and published remain distinct states.

After two consecutive attempts at the same task/approach fail to produce meaningful progress, stop repeating it. Record the failure, inspect whether an ambiguous mutation completed, and choose a materially different approach or identify the blocker. Do not infer blanket permission denial, exhausted credits or a source defect from a runtime replacement.

Consolidate again after a major milestone, substantial direction/task change, repeated execution failures, repeated rediscovery or constrained context capacity. Project continuity must reside in repository artifacts, not this conversation. Do not run roadmap synchronization scripts from stale registry stages without checking current scope and remote state.

Operational recovery does not authorize feature fixes, destructive Git, worktree deletion, automatic merges or deployment. The checkpoint states the current execution mode and exact resume action. Do not claim conversation context was physically cleared unless a native mechanism confirms it.
