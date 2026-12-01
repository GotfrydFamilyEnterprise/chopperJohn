# Recovery checkpoint — start here

**Execution mode: RECOVERY COMPLETE — STOPPED. Feature development remains suspended.** The fresh-agent recovery audit passed; B8 is complete. The handoff branch is `docs/operational-recovery`; fresh-session acquisition/access/build/team procedures are in `docs/project/session-bootstrap.md`. B9 startup instructions are published and independently reviewed; this session has not resumed gameplay work. Resume feature work only when requested. No conversation-memory reset has been performed or assumed.

## Objective and approved scope

ChopperJohn is the existing mobile, horizontal browser combined-arms game: retain accepted helicopter flight, physical infantry/projectiles, fair paid troops, rocket breach and rifle HQ capture, with authored JSON mission progression. Preserve legacy Unity and Flight School.

The latest feature request accepted the observed strength and paused extra balance/support experiments. The intended later sequence is: repair the rocket/troop-cap deadlock → integrate the accepted research behavior into Campaign → add several authored JSON levels. Three maps was proposed by the implementer, not explicitly selected by the user. The operational recovery replaced feature execution. The following request adds only fresh-session instructions and handoff publication; feature implementation remains stopped in this session.

## Checkout and authority

- Recovery checkout: `/workspace/chopperJohn-ops-recovery`, branch `docs/operational-recovery`, based on public `master` d7101a8c3dbddc494a6914c77cee026dce4b1862. Check `git status --short` and `git log -1` for the checkpoint commit; do not guess its final SHA from this document.
- **Authoritative work tree:** `.work-dag/dag.json` in this checkout. Original20 IDs/parents/history retained; B8 is the operational recovery item. Its detail is `.work-dag/node-context.md#b8`; B8 is done; operational cursor B9 is done after bootstrap publication; it has not advanced to feature work. This checkout is the tracking writer in the original environment. A new environment designates its fetched handoff checkout as writer using session-bootstrap.md; other worktree snapshots stay historical.
- Read `AGENTS.md`, `CLAUDE.md` and `docs/token-efficient-workflow.md`; then the selected node/dependencies. A fresh session follows `docs/project/session-bootstrap.md`; before install/build/serve/test it reads `docs/quality/build-and-test.md` and the executable configurations named there. Behavioral authority: relevant `docs/specs/requirements.md`, `acceptance.md`, and current recorded decisions. `implementation-status.md` is chronological history, not a live completion register.
- `docs/project/work-item-crosswalk.md` maps18 existing roadmap keys and13 historical V1 stories onto the same DAG. Registry stages are historical inputs; do not run synchronization scripts blindly.

## Verified baseline versus WIP

PR35/36/41/43/45/47 are merged. Public source is d7101a8, with178 unit/139 browser checks and successful Pages publication (runs45746817073/45746816447). Production: https://gotfrydfamilyenterprise.github.io/chopperJohn/campaign.html . The paid comparison is at `platoon-lab.html?study=combined`; it does not activate its research policy in Campaign.

There are exactly two authored maps: `first-assault` and `ridgeline`. No new level pack, generator or Campaign protected-policy integration was implemented. Current validator drops unsupported faction tactic fields. Blue ordinary purchases remain manual; commissioned platoons alone may recruit automatically.

The uncommitted issue48 draft is in `/workspace/chopperJohn-recovery`, branch `fix/48-rocket-recovery`, based on d7101a8. Seven tracked changes plus one new module are intact. Issue48 is open; no remote source branch/PR/deployment was verified (query returned404).16 focused/187 full module tests passed, but independent review found a genuine additional cap deadlock. No issue48 browser log exists. The old “passes tests” result is not acceptance.

## Exact next feature item after recovery: B7

Load `.work-dag/node-context.md#b7`, then T6 and relevant CAP/CP/PL acceptance. **Do not implement it as part of recovery.**

The explicit Capture rifle command creates a25-Supply rifle at HQ, retiring one non-guard field rocketeer without refund only at15 cap. This retirement UX is a draft proposal, not an explicitly accepted design. Its advance order has `captureReinforcement:true`; `updatePlatoons` treats it as a generic recruit, and `attach` overwrites that flag. A blue assembling platoon can then trap the only capture rifle waiting for an impossible second rifle slot at15 cap. Both teams lose the explicit order; their default recipes differ.

Affected feature files, all in that preserved worktree:

```text
docs/js/battlefield/ai/assaultRecovery.js       (new)
docs/js/battlefield/ai/platoons.js              (reuse candidate/attach)
docs/js/battlefield/campaign/world.js
docs/js/battlefield/campaign/scene.js
docs/campaign.html
tests-unit/campaign.test.js
tests/campaign.spec.js
docs/specs/implementation-status.md
```

Smallest action: add the failing assembling-platoon/full-cap explicit-order regression, then preserve the capture command through recruitment (exclude it from generic adoption or use an equivalent reviewed order contract). No damage/range/HP tuning. Acceptance: independent rifle keeps its order in both directions, cap/accounting/guards/pause/result/factory safety hold, rockets physically recover/fire, rifle physically captures, and actual UI/browser/independent review pass before user acceptance/merge.

## Validation and preservation

From the recovery checkout:

```sh
python3 scripts/verify-recovery.py --final
python3 -I -m unittest discover -s .agents/skills/work-dag/tests -v
git apply --check docs/quality/recovery-evidence/issue48-working-changes.patch
node docs/quality/recovery-evidence/reproduce-capture-blocker.mjs /workspace/chopperJohn-recovery
```

The last command currently **must exit1** with `FAIL_KNOWN_BLOCKER`; that verifies the known defect, not a feature pass. After the future fix it must pass. In the feature checkout, run `node tests-unit/campaign.test.js`, then justified `npm run test:unit` and affected Playwright Campaign cases. Use exact-head GitHub CI when local browser execution cannot start; inspect real results and applicable mobile screenshots. Do not repeat a stalled permission/tool request indefinitely or infer a queued run passed.

Original work/refs/index semantics and evidence are inventoried in `docs/quality/recovery-evidence/workspace-before.json`; current feature hashes in `issue48-files.json`; exact restore patch includes the new module. Full backup is `/workspace/recovery-preservation/operational-reset/`. If the original feature worktree is absent, use a NEW isolated checkout at d7101a8 and apply that patch; never apply it over the existing WIP or reset/delete worktrees.

## Context to load only as needed

- Current risks/failures/decisions: `docs/project/recovery-findings.md`.
- Module boundaries/schema: `docs/campaign/README.md`; exact requirement/acceptance IDs in specs.
- Historical tactics/results/rejected geometry: B1/B2/B4/B5 and their linked reports. No new matrix is required merely to resume B7.
- Independent issue48 failure review and probe/evidence: `docs/quality/recovery-evidence/issue48-independent-review.md` and `capture-blocker-current.json`.
- Recovery validation, preservation proof and fresh-agent audit: `docs/quality/recovery-evidence/recovery-validation.json` and `independent-recovery-audit.md`. Final committed-state proof is also at `/workspace/recovery-preservation/operational-reset/final-committed-validation.json`.

Do not initially reload raw matrices, every old status section, all GitHub issue bodies, old CDN preview attempts or the conversation. Unresolved facts stay UNKNOWN; unperformed checks stay UNVERIFIED. Physical Safari/Home Screen acceptance and current GitHub Project existence are not established. GitHub write failures did not establish blanket denial; old ProjectV2 denial was action-specific. Follow AGENTS.md's two-failed-attempt stop rule and update this checkpoint before changing work items.
