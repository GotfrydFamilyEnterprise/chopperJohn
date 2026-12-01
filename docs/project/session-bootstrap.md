# Fresh-session bootstrap

This is the executable startup procedure, not another backlog. The copy/paste prompt needs only the repository, handoff branch, this entry point and authorization to resume. Project authority, scope and completion rules remain in their linked files.

## Acquire the handoff without losing work

Repository: `https://github.com/GotfrydFamilyEnterprise/chopperJohn.git`. Handoff branch: `docs/operational-recovery`; product branch: `master`. Fetch the current remote handoff tip rather than assuming an old SHA or that these instructions are already on master.

Inspect existing checkouts with `git worktree list`, `git status --short`, `git branch --show-current` and `git log -1`. Reuse the correct clean checkout or create a separate clone/worktree. Never pull over dirty changes, reset, force-push or delete prior worktrees. For an existing clean handoff checkout, `git fetch origin refs/heads/docs/operational-recovery:refs/remotes/origin/docs/operational-recovery` followed by `git merge --ff-only origin/docs/operational-recovery` updates it safely. If it has diverged, preserve both tips and inspect; do not replace either. A missing checkout can be cloned with `git clone --branch docs/operational-recovery --single-branch https://github.com/GotfrydFamilyEnterprise/chopperJohn.git`; fetch master separately when needed with `git fetch origin refs/heads/master:refs/remotes/origin/master`. Explicit destination refspecs also work when an existing clone tracks only master; do not merge an unchecked stale remote-tracking ref.

The checkout containing this fetched handoff becomes the single tracking writer. Absolute paths in the recovery inventory describe the previous environment; discover paths again. Other branch snapshots are historical. The checkpoint's STOPPED state remains effective unless the new user prompt explicitly authorizes feature resumption. Loading/provisioning alone does not authorize gameplay edits.

## Required reads before any implementation or test command

1. `AGENTS.md`, `CLAUDE.md`, `docs/token-efficient-workflow.md`, then `docs/project/recovery-checkpoint.md`.
2. `.agents/skills/work-dag/SKILL.md`; run its existing `show --notes` and `where`. Read only the selected node, actual dependencies and outputs in `.work-dag/node-context.md`, plus relevant crosswalk records.
3. Relevant sections of `docs/specs/requirements.md`, `acceptance.md`, `decisions.md` and the chronological `implementation-status.md`. Consult `v1-helicopter-plan.md` only when that story is implicated. Use `docs/campaign/README.md` for module/schema boundaries and `docs/quality/adversarial-review.md` for the review contract.
4. **Always read `docs/quality/build-and-test.md`, `package.json`, `package-lock.json`, `playwright.config.js` and `.github/workflows/browser-tests.yml` before installing dependencies, building, serving or testing.** For UI/browser work also read `docs/quality/control-testing.md`. If source configuration has changed, reconcile the runbook before using its examples.

Do not load all historical matrices or the prior conversation. The checkpoint and selected records identify additional evidence only when needed.

## Establish actual capabilities and request missing access

Use available Cloud runtime guidance/status tools first; wait for the selected starting environment when its files are needed. Verify one real workspace command; a provider saying running is insufficient. Record the chosen checkout, exact HEAD and dirty state.

| Capability | Probe / action when needed | Access to request only if missing |
| --- | --- | --- |
| Workspace and tools | Read/write a task-owned path; check Git, Node/npm and Python versions per build runbook | Execution environment and write access to the repository, its Git metadata, task temp/cache paths |
| Git repository | `git ls-remote origin HEAD`; fetch the handoff and needed baseline | Network access to the existing HTTPS remote; configured GitHub repository connection if authentication fails |
| Push/PR/issue workflow | Inspect connection identity and repository permissions; actual authorized push later proves write access | Repository contents and PR/issue write access; Actions/artifact/Pages read access for validation. Read success alone proves no write access |
| Dependencies/browser | Use lockfile, configured registry and Playwright installer from build runbook | Network to the actual registry/browser download hosts; task cache writes. Exact OS dependencies only if browser launch requires them |
| Local test server | Inspect listeners and select an unreserved free port | Local process/loopback access. Inbound preview access only if a preview is requested |
| Parallel agents | Inspect available agent tools, then spawn scoped workers below | Native agent capability if unavailable; never pretend a serial self-review was independent |

For sandbox-denied commands, request the tool's narrowly scoped network/filesystem access and continue independent work. Use the Cloud package helper for OS libraries when required; follow its actual privilege rules. Do not ask for passwords, paste tokens, disable TLS, change proxy settings or request blanket admin/ProjectV2 access. For an actual denied GitHub push, follow the runtime's repository-selection/permission recovery, preserving the exact reported repository/login. Distinguish missing capability, network failure, denied service access and a concealed/missing ref. If a request is rejected, report the action and stated reason; do not infer a general denial. Follow AGENTS.md's two-failed-attempt rule.

## Coordinate a small agent team

This workflow explicitly requests multiple agents when native tools exist. Default to the coordinator plus two bounded workers where their work can proceed independently; use fewer active workers when dependencies require sequencing. Do not spawn agents merely to wait, and do not use external model APIs or provision paid resources.

- **Coordinator:** owns the canonical DAG/checkpoint, scope, integration, Git mutations, remote verification and concise user updates. It continues useful authorized work while a worker runs; it is not a passive dispatcher.
- **Implementation worker:** receives the selected node/dependencies, requirement IDs, exact checkout, acceptance criteria and an exclusive file list. It implements the smallest coherent change. Only one writer owns any source/test file; workers do not switch shared branches or commit without assignment.
- **Validation worker:** independently derives negative cases or performs an assigned nonoverlapping test/browser task. Agree artifact paths, server ports and test-output ownership first; serialize runs that write shared screenshots or test-results. Return compact commands/results/evidence, not raw context dumps.
- **Fresh adversarial reviewer:** after the change stabilizes, start a new context with no inherited implementer narrative. Supply required files, diff/base, criteria and evidence locations; follow `adversarial-review.md`. Reuse a freed worker slot so the normal team is at most three concurrent agents including coordinator. Reviewer writes its report, never the production fix. Re-review only findings and affected risks.

Each assignment states purpose, owned artifacts, constraints, acceptance, stop condition and report path. Do not fork the full conversation; send a short file-based task. Worker findings go to the coordinator; only the coordinator mutates DAG state. Missing native agent support is a capability limitation to resolve or disclose, not permission to bypass independent acceptance.

Use the existing token-efficient delivery loop and context-hygiene rules rather than inventing another pipeline. Push scoped commits, create a PR, verify exact remote SHA and applicable CI; user acceptance is still required before merge. A pushed handoff is not a production deployment. When tools/session end, persist actual progress, blocker and next action before stopping; agents are not background daemons and cannot guarantee progress after a session stops.

## Resume the preserved feature, not a reconstruction

After explicit resumption authorization, B7 is the next feature node; do not use `next` blindly (it would select a different pending trunk item). First address the missing explicit-order/full-cap regression identified there. Do not start new maps or another Monte Carlo sweep first.

If `/workspace/chopperJohn-recovery` still exists, verify its branch/diff against `issue48-files.json` and preserve it. If absent, use the checkpoint's NEW isolated d7101a8 checkout procedure and exact `issue48-working-changes.patch`, including the new module; run `git apply --check` before applying and compare the restored eight file hashes. Fetch the base commit if a single-branch clone lacks it. Do not restore node_modules symlinks from the archive; install this checkout's dependencies. Keep coordination instructions and DAG writes in the canonical handoff checkout, not the older feature branch snapshot. Do not apply the archive over live WIP or silently bundle the recovery documentation into the gameplay PR.

The historical preservation verifier requires the original backup to establish original workspace identity. In a clean environment it reports unavailable preservation as UNVERIFIED while checking portable structure/archive/patch evidence. Read `docs/quality/recovery-evidence/README.md` before interpreting it; original-path existence alone does not prove that a new clone is the old worktree.
