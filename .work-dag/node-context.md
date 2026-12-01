# Work-tree node context

This is detail attached to the existing `.work-dag/dag.json`, not a second execution tree. Each node links directly to its section. The JSON owns IDs, hierarchy, cursor and coarse status; the **Status** field below is its verified implementation classification. Historical notes are append-only observations and may be superseded by this record. Read one node and its prerequisites, not this entire history by default.

## Shared constraints

Authority: latest explicit user scope, AGENTS.md, authoritative requirements/acceptance and scoped decisions. Preserve Unity/Flight School; modules stay under docs/js/battlefield. Deterministic real engine, ordinary shared economy and roles; normal Blue is manual except commissioned paid platoons. No hidden buffs, forced victories, auto-merge or invented validation. Component research completion is not Campaign activation. Current execution mode is **OPERATIONAL RECOVERY; FEATURE DEVELOPMENT SUSPENDED**.

Classification mapping: done may be VERIFIED_COMPLETE only for its stated scope; active/revising may be IN_PROGRESS or PARTIALLY_COMPLETE; pending may be NOT_STARTED or partially implemented; parked denotes BLOCKED/deferred pending an explicit prerequisite. IMPLEMENTED_UNVERIFIED means code exists without sufficient acceptance evidence; SUPERSEDED describes replaced work/contracts, not deleted history. UNKNOWN is missing information; UNVERIFIED is an unestablished claim. Parent edges are structural and do not by themselves imply temporal prerequisites. Explicit Dependencies fields state the latter.

Preservation and source observations are under docs/quality/recovery-evidence. External raw datasets remain archived outside Git and are referenced with their limits. Old worktree/checkpoint copies must not be operated as concurrent writers. Additional18 roadmap items and13 historical V1 stories are enriched in docs/project/work-item-crosswalk.md and attached to these nodes.

## R0

- **Identity:** R0 — Deliver the ChopperJohn combined-arms campaign
- **Objective:** Deliver the mobile ChopperJohn combined-arms Campaign with JSON-authored progression.
- **Intent:** Preserve the accepted flight feel and tactical value of infantry while giving the helicopter a meaningful support role.
- **Requirements:** SYS/UI/EC/AI/V1-plan/BAL/CAP/TL/CP/PL/QA contracts in docs/specs/requirements.md and acceptance.md; functional behavior plus mobile usability, deterministic observability and isolated code.
- **Acceptance criteria:** Accepted playable missions, fair actual economy, legitimate rifle HQ victories, validated controls/progression, independent review and exact-source Pages publication.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** All trunk stages contribute. T10/T11 generation are optional, not release prerequisites.
- **Status:** PARTIALLY_COMPLETE — baseline is published; latest integration, recovery bug and added missions are incomplete.
- **Implementation:** Flight School, classic Skirmish, Campaign, terrain/platoon labs exist. Master d7101a8 includes merged PR47; current catalogue has two maps. Issue48 is local WIP with a confirmed blocker.
- **Affected artifacts:** docs/campaign.html; docs/js/battlefield/; docs/campaign/; docs/specs/; .work-dag/dag.json.
- **Decisions:** Latest user directive suspends feature development for operational recovery. Earlier user accepted current strength, paused more balance experiments, requested integration and several JSON levels.
- **Alternatives rejected:** Automatic blue buying was superseded by manual buying except commissioned platoons. Fixed800 rocket reach was superseded by relative-height reach. Further mandatory Monte Carlo/air trials are paused by user.
- **Validation:** docs/quality/recovery-evidence/github-observation.json; published-ci-summary.json: master178 unit/139 browser PASS and Pages success. This recovery is not a fresh full-game acceptance.
- **Remaining work:** After the operational stop is lifted: B7 repair, T6 policy integration, T9 authored levels, T12 applicable release/device acceptance.
- **Known issues:** Physical Safari checklist remains UNVERIFIED. JSON maps are authored, not procedural. Do not mistake a lab policy for Campaign activation.
- **Next action:** Stop at the completed B9 handoff; fresh session may resume B7 when explicitly authorized.

## T1

- **Identity:** T1 — Workflow: review tracking skill
- **Objective:** Review and validate the adopted tracking skill.
- **Intent:** Establish reliable local execution tracking without confusing it with feature acceptance.
- **Requirements:** Work-dag CLI contract and VALIDATION.md; deterministic state/history, safe resume and documented error limits.
- **Acceptance criteria:** Bundled tests pass; actual installed skill and reviewed limits are identifiable.
- **Constraints:** Never force-init an existing state. Preserve documented inherited malformed-input limitations.
- **Dependencies:** No gameplay prerequisite.
- **Status:** VERIFIED_COMPLETE — workflow-only scope.
- **Implementation:** Skill source/tests and validation notes are merged through PR36.
- **Affected artifacts:** .agents/skills/work-dag/SKILL.md; scripts/dag.py and tests/test_dag.py; VALIDATION.md (all under the skill directory).
- **Decisions:** A DAG is bookkeeping, not a pipeline runner or release proof.
- **Alternatives rejected:** Inferring acceptance from a done tracking label.
- **Validation:** PR36 merged bfb3919; 16 tests recorded historically; recovery rerun in docs/quality/recovery-evidence/dag-unit-validation.txt.
- **Remaining work:** Maintain the skill if changed; do not reopen gameplay as part of this workflow task.
- **Known issues:** CLI may raise unhandled errors for malformed state shapes; see VALIDATION.md. It has no rich status schema, so use linked node classifications.
- **Next action:** Load the existing skill only when needed; do not reinstall.

## T2

- **Identity:** T2 — Workflow: merge tracking skill
- **Objective:** Merge and import the accepted tracking skill.
- **Intent:** Make shared instructions and CLI available to the project.
- **Requirements:** Preserve project instructions, exact accepted source and existing edits.
- **Acceptance criteria:** PR36 merged and its files present on master; no gameplay edits implied.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** T1.
- **Status:** VERIFIED_COMPLETE — skill integration only.
- **Implementation:** AGENTS work-dag guidance and eight skill files are in main.
- **Affected artifacts:** AGENTS.md; .agents/skills/work-dag/.
- **Decisions:** User authorized PR36 merge; GitHub API object import was used when shell networking failed.
- **Alternatives rejected:** Replacing the project or throwing away worktrees to refresh a skill.
- **Validation:** Merge bfb3919 in local history and GitHub metadata.
- **Remaining work:** None for the original installation.
- **Known issues:** No additional issue established; shared risks above still apply.
- **Next action:** Use the merged skill; do not recreate its branch.

## T3

- **Identity:** T3 — Workflow: exercise tracking
- **Objective:** Exercise the skill on real project tracking.
- **Intent:** Prove resume, dependencies and cursor behavior before relying on them.
- **Requirements:** Use real IDs/history, reject cycles and accidental overwrite, preserve bytes during read-only probes.
- **Acceptance criteria:** State resumes in a new process; read-only checks leave it unchanged; branch/link/park/cursor paths work.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** T1/T2; B1 was used as an example dependency, not a prerequisite to validating the tracker.
- **Status:** VERIFIED_COMPLETE — historical workflow exercise.
- **Implementation:** Existing DAG contains original workflow nodes and shared B1 dependency under T3/T4/T6.
- **Affected artifacts:** .work-dag/exercise.md; .work-dag/dag.json.
- **Decisions:** Keep workflow installation distinct from future game work.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** exercise.md records seven live-state probes; current DAG unit rerun is additional workflow evidence.
- **Remaining work:** No gameplay acceptance inferred.
- **Known issues:** No additional issue established; shared risks above still apply.
- **Next action:** Continue using the same IDs and state.

## T4

- **Identity:** T4 — Workflow: save initial local plan
- **Objective:** Save the initial local plan and handoff.
- **Intent:** Survive a process restart without relying on chat memory.
- **Requirements:** Local state/exercise evidence must persist; no extra product change.
- **Acceptance criteria:** Saved JSON and exercise report are readable and resumable.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** T3.
- **Status:** VERIFIED_COMPLETE — explicitly local persistence scope.
- **Implementation:** Original root state and exercise existed untracked; later planning branch versions state, but branch copies diverged.
- **Affected artifacts:** .work-dag/dag.json; .work-dag/exercise.md; docs/quality/recovery-evidence/workspace-before.json.
- **Decisions:** Initial local-only evidence was intentional; it was not a production release. Recovery imports the newest live root state once and declares one writer.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** Preservation snapshot confirms both original files; current validator checks state references.
- **Remaining work:** Do not infer GitHub synchronization from this historical local completion.
- **Known issues:** Old local docs branch cdaaceb is ahead of remote PR39 head8c63f9a and lacks later B7/root notes. Do not overwrite the newer canonical state with it.
- **Next action:** Use the operational-recovery state; original worktree copies are preserved snapshots.

## T5

- **Identity:** T5 — Reconcile the end-to-end game roadmap
- **Objective:** Reconcile original requirements with the end-to-end roadmap.
- **Intent:** Avoid losing Campaign/level goals during isolated tactics work.
- **Requirements:** Trace requirements, implemented releases, future work, dependencies and unknown decisions; no speculative dates.
- **Acceptance criteria:** A reviewed product plan identifies current/pending/proposed scope and distinguishes production, labs and optional generation.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B3.
- **Status:** VERIFIED_COMPLETE — original local planning deliverable; production merge of PR39 is NOT complete.
- **Implementation:** Original four-file planning PR39 remains open. Recovery corrects stale active claims, preserves original roadmap revisions and enriches this same DAG.
- **Affected artifacts:** docs/roadmap.md; docs/project/work-item-crosswalk.md; docs/project/history/; PR39.
- **Decisions:** Authored campaign can ship without procedural generation. Future stages do not become implemented merely because the plan exists.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** Original independent planning review is recorded in DAG history; PR39 metadata confirms open/unmerged. Recovery audit separately validates refreshed records.
- **Remaining work:** Merging the old planning PR is separate; reconcile overlap with this recovery branch before any merge.
- **Known issues:** Root and planning-branch roadmaps contained stale main/pre-merge text. Original GitHub Project creation failed; no current project ID is recorded.
- **Next action:** Use current docs/roadmap.md and referenced node, not historical stage tables.

## B3

- **Identity:** B3 — Requirements and release audit
- **Objective:** Audit requirements, releases and missing planning boundaries.
- **Intent:** Support T5 with evidence rather than inferred completion.
- **Requirements:** Inspect authoritative specs, source catalogue, PR state and generation proposals.
- **Acceptance criteria:** Identify implemented/pending/proposed work and explicitly label uncertainty.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** T5 context; parent relation is not a circular execution prerequisite.
- **Status:** VERIFIED_COMPLETE — historical audit scope, refreshed by B8.
- **Implementation:** Audit identified two authored maps, no generator, stale release labels and remaining device acceptance.
- **Affected artifacts:** docs/roadmap.md; docs/specs/; docs/project/work-item-crosswalk.md.
- **Decisions:** Generation design needs a separate decision; geometric terrain is not cover-seeking AI.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** Current catalogue inspection and GitHub evidence confirm these boundaries.
- **Remaining work:** Ongoing discrepancies belong to their nodes; no hidden feature completion.
- **Known issues:** Historical audit text is evidence of what was observed then, not the latest repository state.
- **Next action:** Refer to B8 findings for the latest audit.

## B1

- **Identity:** B1 — Paid assault harness merged (PR35)
- **Objective:** Provide a fully paid HQ assault fixture.
- **Intent:** Remove preassembly-grant confounds from base-assault comparisons.
- **Requirements:** PL-10/QA-01; actual120 start,5/s income,240 bank,25/60 costs,2s cooldown,15 cap; physical deployment.
- **Acceptance criteria:** All initial troops pay and walk; fixed/replacement modes are distinct; accounts/pause/determinism verified.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** Existing Campaign engine and economy; shared parents T3/T4/T6 remain preserved.
- **Status:** VERIFIED_COMPLETE — research harness merged, not Campaign balance.
- **Implementation:** createAssaultStudy/stepAssaultStudy use the real world/encounter engine and normal Supply.
- **Affected artifacts:** docs/js/battlefield/platoons/assaultStudy.js; tests-unit/fob-assault-study.test.js; docs/quality/paid-fob-assault-study.md.
- **Decisions:** Keep paid preparation/time in outcomes; do not call grants natural purchases.
- **Alternatives rejected:** Treating preassembled/granted fixture wins as proof of affordable natural assaults.
- **Validation:** PR35 merge08e74ca; four focused tests and historical162 unit/129 browser evidence; files remain in published baseline.
- **Remaining work:** No original harness feature gap established; future engine changes invalidate affected historical outcomes.
- **Known issues:** Some old notes say PR35 unmerged/not on main; those labels are superseded by verified merge metadata.
- **Next action:** Reuse its engine/provisioning instead of forking combat.

## B4

- **Identity:** B4 — Monte Carlo research merged (PR41)
- **Objective:** Compare opt-in assault positioning with paired seeded trials.
- **Intent:** Find where grouping helps without erasing doctrine disadvantages.
- **Requirements:** PL-10; matched within-roster resources, disjoint training/holdout, confidence intervals and honest unfinished outcomes.
- **Acceptance criteria:** Runner reproduces outcomes/ledgers; analysis reports wins, losses, costs, timeouts and mirror dependence without global activation.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B1.
- **Status:** VERIFIED_COMPLETE — bounded research package merged.
- **Implementation:** Monte Carlo runner and reserve600/640/680 policies are opt-in. reserve680 selected in development; report contains frozen holdout results.
- **Affected artifacts:** scripts/platoon-monte-carlo.mjs; tests-unit/platoon-monte-carlo.test.js; docs/quality/monte-carlo-assaults.md.
- **Decisions:** 20 holdout seeds per arm and paired mirrors are not40 independent samples; prepared success overshot proposed target while supplied capture failed.
- **Alternatives rejected:** Tuning until every doctrine wins; pooling mirrors as independent; treating unfinished as draw.
- **Validation:** PR41 merged d05fa01; historical168 module/129 browser and independent default-order/data audit are recorded in report.
- **Remaining work:** No ordinary-game activation or calibrated Campaign claim. User later paused further tuning.
- **Known issues:** Historical outcome evidence applies to its exact engine/policy version. It does not solve reinforced takeover.
- **Next action:** Reuse recorded findings; do not repeat the full matrix for this recovery.

## B2

- **Identity:** B2 — Leader-protection research merged (PR43)
- **Objective:** Preserve leaders/capture capability under reinforcement pressure.
- **Intent:** Avoid losing the whole paid assault when a leader stands in launcher splash.
- **Requirements:** PL-07/08/10 and AI-05; ordinary HP/costs, public threat observations, normal60/80 regroup and no hidden bonus.
- **Acceptance criteria:** Leader spacing physically progresses without formation deadlock; survival/capture/spending reported separately.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B1/B4.
- **Status:** VERIFIED_COMPLETE — research only, merged.
- **Implementation:** rear140 policy keeps leader behind joined launchers under a forward hostile rocket threat; launcher offsets180–220 leave forward slack.
- **Affected artifacts:** docs/js/battlefield/ai/platoons.js; scripts/platoon-monte-carlo.mjs; docs/quality/reinforcement-response.md.
- **Decisions:** Survival is not capture/economic superiority. All supplied captures remained0/20 despite improved leader survival.
- **Alternatives rejected:** Rear gaps incompatible with80–160 launcher offsets stalled geometry. Phase-screen/push prototypes increased attrition. These are archived in reinforcement artifacts, not active options.
- **Validation:** PR43 merge fd4ec84;240 fresh battles, independent3,768-purchase audit and final172 module/129 browser history.
- **Remaining work:** Campaign promotion remains T6 work; user accepted current strength and stopped extra tuning.
- **Known issues:** Do not reset the leader band to80/160 or reuse rejected phases without a new justified story.
- **Next action:** Preserve the accepted package and its scope; inspect T6 before integrating.

## B5

- **Identity:** B5 — Coordinated assault forces (#44)
- **Objective:** Compare whole assault forces at identical initial composition/value.
- **Intent:** Allow several platoons/support troops to capture together; one platoon need not overrun alone.
- **Requirements:** PL-10; one8 vs two4 vs4+independent4,4R4K/340, real paid HQ assembly, fixed/supplied and coordinated/staggered cases.
- **Acceptance criteria:** Actual combined-force capture/defense/unfinished, fair accounting and corrected single-component schedule invariance.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B1/B2/B4.
- **Status:** VERIFIED_COMPLETE — bounded comparison study merged.
- **Implementation:** combinedAssaultStudy plus worker benchmark share the actual engine.Three layouts, two departure modes and two replacement modes plus paired mirrors give24 strata and240 rows.
- **Affected artifacts:** docs/js/battlefield/platoons/combinedAssaultStudy.js; scripts/combined-assault-benchmark.mjs; tests-unit/combined-assault-study.test.js; docs/quality/combined-assaults.md.
- **Decisions:** Ten seeds7001–7010 with paired mirrors. Coordinated two4 captured10/10 each direction against fixed garrison; all supplied arms0/10 and unfinished. Baseline/control and package confounds are disclosed.
- **Alternatives rejected:** Original one-tick release confound matrix (protocol-bug-original.json) is historical; rerun reused same seeds and was not a new independent holdout.
- **Validation:** PR45 merged b2b91c8;178 unit/132 browser; corrected matrix hashff0632f55943e8c0f7c1041d3ae70e9dceb2421dd754704b82128a144ccf0999; independent6,259-transaction audit.
- **Remaining work:** No universal superiority, production doctrine or reinforced-base solution follows.
- **Known issues:** maxLeaderGap samples first active group only. One/two/support have3/2/3 capture-eligible rifles, so this is a formation/leader package comparison.
- **Next action:** Read the corrected report; reuse exact fixture for targeted regressions only.

## B6

- **Identity:** B6 — Playable combined-force lab merged (PR47)
- **Objective:** Expose the paid comparison as a playable observation lab.
- **Intent:** Let the user inspect tactical behavior rather than rely on simulated percentages.
- **Requirements:** PL-11/QA-01; real controls, same stepper, seed/mirror/release/resupply, actual counts/spending and both leaders; classic mode and production hook absence.
- **Acceptance criteria:** All three layouts match direct fixture state; captures/timeouts are genuine; reset/pause/camera/mobile controls work; accepted merge and Pages source verified.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B5.
- **Status:** VERIFIED_COMPLETE — lab only, published on main.
- **Implementation:** Study selector in platoon-lab.html dispatches the shared combined fixture. Invalid settings gate transport; test introspection only under?test.
- **Affected artifacts:** docs/platoon-lab.html; docs/js/battlefield/platoons/scene.js; tests/playable-assaults.spec.js; docs/quality/recovery-evidence/pr47-independent-review.md.
- **Decisions:** Reset clears Zoom; inactive selectors are hidden and disabled. No new Campaign policy or manual helicopter lab mode.
- **Alternatives rejected:** Pre-pause timestamp assertion produced a test race; sample after click. raw.githack was a temporary preview with interstitial/proxy caveats; user prefers normal GitHub hosting.
- **Validation:** PR47 merged d7101a8; exact-head178 unit/139 browser, independent source/VM/mobile/preview review; post-merge CI45746817073 and Pages45746816447 succeeded.
- **Remaining work:** Physical Safari remains T12; this lab does not itself integrate research tactics into levels.
- **Known issues:** Menu v2.2.0 alone cannot identify exact published source. Use commit/CI/deployment evidence.
- **Next action:** Use the normal Pages lab route documented in checkpoint.

## T6

- **Identity:** T6 — Resolve defended-base assault tactics
- **Objective:** Integrate accepted soldier tactics and remove base-assault deadlocks.
- **Intent:** Turn isolated capabilities into useful Campaign behavior while retaining unit roles.
- **Requirements:** PL-01–11/CP-02/CAP-01–06; user accepted current strength, asked integration and end-of-level recovery, not more balancing.
- **Acceptance criteria:** Rockets remain useful at unresolved structures; legitimate rifle capture stays possible; accepted positioning can be selected/configured in Campaign with normal costs and stats.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** B7 is blocking; B2/B5 provide accepted behavior. T9 new levels follow integration.
- **Status:** PARTIALLY_COMPLETE — research/lab done; bug repair and Campaign promotion not complete.
- **Implementation:** Existing Campaign sergeants/cohesion are live, but redStrategy defaults assault, blue UI selects ordinary Siege; rear140 is only set by research/lab fixture code.
- **Affected artifacts:** docs/js/battlefield/ai/platoons.js; campaign/world.js, scene.js, definition.js; docs/campaign/*.json; B7.
- **Decisions:** Pause extra helicopter/Monte Carlo trials per user. Exact named Campaign default/recipe is not a settled user decision. Integration should declare configuration and prove parity, not retune strength.
- **Alternatives rejected:** More mandatory balance research after user accepted play; silently adding unsupported JSON tactic fields; applying research buffs globally.
- **Validation:** Merged B1/B2/B4/B5/B6 and published baseline CI; no completed promotion test or source branch exists.
- **Remaining work:** B7 first, then scoped named/configurable doctrine integration; expose validated JSON fields in validator, runtime and UI.
- **Known issues:** validateBattlefield drops unsupported faction doctrine fields. Three new missions and protected-doctrine integration were planned, not implemented. Earlier target percentages are no longer an active shipping gate.
- **Next action:** After operational stop is lifted, resume B7 only.

## B7

- **Identity:** B7 — Campaign rocket and capture-cap recovery
- **Objective:** Repair overshot rocketeers and inability to recruit a capturing rifle at cap.
- **Intent:** Recover a playable mission without granting capture to rockets or restarting.
- **Requirements:** CAP-01/03, CP-02, PL-02/03, QA-01; source tests must cover both directions, normal prices/cooldown/cap, guards, active platoons, actual movement and real capture.
- **Acceptance criteria:** Rockets physically return/fire after overshoot; explicit capture purchase preserves its order and remains independent even with assembling platoons at cap; no free troops/front spawn/refund, failed orders non-destructive; browser/review/CI gates pass.
- **Constraints:** No feature edits during operational recovery. Do not overwrite WIP or copy old files over it. Preserve3HP rifles/4HP rockets,15 cap and ordinary economy. Retirement must remain explicit and atomic if retained.
- **Dependencies:** B8 operational handoff; no additional balance trial is required.
- **Status:** BLOCKED — PARTIALLY_COMPLETE local WIP; independent acceptance FAIL, no remote branch/PR/deployment.
- **Implementation:** Eight-file draft on fix/48-rocket-recovery. assaultRecovery.js tracks nearest enemy structures and explicit rifle purchase; world movement/guard bypass, platoon recovery and menu action are wired. A normal recruitment candidate still adopts captureReinforcement and attach erases the flag.
- **Affected artifacts:** Feature worktree /workspace/chopperJohn-recovery; docs/js/battlefield/ai/assaultRecovery.js and platoons.js; campaign/world.js and scene.js; docs/campaign.html; tests-unit/campaign.test.js; tests/campaign.spec.js; implementation-status.md. Exact patch and hashes: docs/quality/recovery-evidence/issue48-working-changes.patch and issue48-files.json.
- **Decisions:** User authorized solving the deadlock. Retire-one-field-rocketeer/no-refund plus25-Supply HQ rifle is an IMPLEMENTER PROPOSAL in the draft, not an explicitly accepted UX/economy decision. Preserve manual blue, guards and actual capture rules.
- **Alternatives rejected:** Rockets capturing HQ; free or front-spawned rifles; automatic blue troop buying; declaring187 passing tests proof of the missing order interaction.
- **Validation:** Existing focused16 and full187 module tests PASS; independent187/17 probes PASS but adoption probe FAIL. Recovery portable diagnostic repeats flag loss on both teams; blue default group has an impossible rifle vacancy at15 cap. Browser log is absent; no browser pass.
- **Remaining work:** Retain explicit capture orders during recruitment, add both-direction at-cap assembling-platoon regression and rerun targeted checks. Validate actual menu/camera/pause and screenshots in browser/CI; independent re-review and user acceptance before merge. Then integrate doctrine separately.
- **Known issues:** Confirmed order diversion in platoons.js reuse/attach. New retirement command lacks a dedicated accepted normative specification; settle/document it before merge. Last runtime/write failures are not proof of blanket GitHub denial.
- **Next action:** In the preserved feature worktree, first add the failing capture-order/platoon regression; then narrowly exclude explicit capture reinforcements from generic reuse or implement an equivalent reviewed order contract. Do NOT apply that fix during this recovery.

## T7

- **Identity:** T7 — Validate helicopter-ground cooperation
- **Objective:** Measure current-engine helicopter/ground cooperation if requested again.
- **Intent:** Quantify support/cost and capture windows instead of assuming ground-only success is required.
- **Requirements:** CP-05/PL-10, V1 helicopter-plan and BAL; same paid ground roster, actual flight/fire/AA/ammo/repair and paired seeds.
- **Acceptance criteria:** A declared support policy is compared honestly with no-air control, reporting actual outcomes/time/cost; no future-input knowledge or forced success.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** A renewed product decision; B7 and integration if later comparisons are needed.
- **Status:** BLOCKED — not started; user explicitly deferred further experiments.
- **Implementation:** Older support studies and aircraft exist; no new current-cohesion support trial was executed under this node.
- **Affected artifacts:** docs/campaign/README.md (historical study); scripts/campaign-benchmark.mjs; issues26/27/28.
- **Decisions:** User accepted observed strength and prioritized integration/levels. Do not continue the earlier mandatory-air-trial critical path without renewed scope.
- **Alternatives rejected:** Treating pre-cohesion support outcomes as current qualification; requiring every lone platoon to beat a supplied FOB.
- **Validation:** Configuration/source inspection and archived older study only. Current paired air-support result is UNVERIFIED.
- **Remaining work:** Only revisit if user requests more support/balance evidence.
- **Known issues:** Historical final-study wording is superseded. No implementation of new support controls or adaptive policy is present.
- **Next action:** Remain parked; not the next implementation.

## T8

- **Identity:** T8 — Develop terrain-aware troop decisions
- **Objective:** Add deliberate terrain-aware troop decisions.
- **Intent:** Build strategic use of existing hills/cover without replacing shared physics.
- **Requirements:** TL/CP/PL primitives; explicit bounded crest/cover/regroup choices, no hidden damage/HP/income bonuses.
- **Acceptance criteria:** One declared decision improves/changes behavior on a reproducible terrain scenario, with physical travel, visibility/ballistics and costs still genuine.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** Existing shared geometry/ballistics; accepted scope and stable B7 mechanics.
- **Status:** NOT_STARTED — deliberate terrain policy; primitives are already implemented.
- **Implementation:** Heightfields, slope walking, line-of-sight, angled bullets, ballistic cover and height-based reach exist. Cover-seeking/crest selection is not implemented.
- **Affected artifacts:** docs/js/battlefield/terrain/; combat/groundInfantry.js; docs/terrain-lab.html; issue29.
- **Decisions:** Do not confuse terrain collision with autonomous terrain tactics.
- **Alternatives rejected:** Spotters, prone/crouch, slope-speed penalties or caves were not approved; do not introduce them as implied requirements.
- **Validation:** Existing TL/CP evidence covers primitives only. New decision acceptance is UNVERIFIED.
- **Remaining work:** Select one bounded policy and scenario when prioritized.
- **Known issues:** No additional issue established; shared risks above still apply.
- **Next action:** Defer during current recovery/integration/level work.

## T9

- **Identity:** T9 — Expand the authored JSON campaign
- **Objective:** Expand the authored JSON campaign after integration.
- **Intent:** Provide progressively more demanding missions with meaningful helicopter support.
- **Requirements:** CP-01–06; preserve existing IDs/progress, real capture/flight/AA and legal geometry; no hidden per-level stat/economy buffs.
- **Acceptance criteria:** Several new valid/capturable missions, catalogue order/unlocks/retry/next/save compatibility and applicable mobile evidence; no claimed difficulty from schema validity alone.
- **Constraints:** Flat170-unit base/200-unit pad footprints, legal spacing/deployments; keep120/5/240/25–60/2s/15cap and5 free3R2K opening units per side.
- **Dependencies:** B7 and T6 Campaign promotion; T8 deliberate AI and T10/T11 procedural generation are not required.
- **Status:** NOT_STARTED — additional content; two existing maps remain implemented.
- **Implementation:** Only first-assault.json and ridgeline.json are in campaign.json. Existing validator supports up to20 entries; result text still says Both missions complete.
- **Affected artifacts:** docs/campaign/; campaign/definition.js, progress.js, scene.js; tests-unit/campaign.test.js and tests/campaign.spec.js; docs/campaign/README.md.
- **Decisions:** User asked SEVERAL new JSON levels. Three was an implementer-proposed first pack, not an explicitly selected user count. Authored maps are approved; procedural generation is not.
- **Alternatives rejected:** Calling combat RNG a level generator; silently ignored config knobs; declaring schema-valid missions strategically qualified.
- **Validation:** Catalogue inspection confirms exactly2. No new map files, level-pack branch, progression run or playability evidence exists.
- **Remaining work:** B7 and doctrine integration first; author proposed small pack, validate footprints/routes/reachability and actual outcomes, generalize completion copy and verify save continuity.
- **Known issues:** Exact pacing/difficulty envelope and default recipe remain UNKNOWN; document chosen defaults rather than invent prior approval.
- **Next action:** After T6 integration, define one new mission acceptance case before authoring the pack.

## T10

- **Identity:** T10 — Design optional seeded level generation
- **Objective:** Decide whether and how procedural level generation is wanted.
- **Intent:** Separate possible future content tooling from approved authored missions.
- **Requirements:** Design-only issue38; define role, deterministic identity/version, legal geometry and qualification contract before implementation.
- **Acceptance criteria:** User agrees supplement/replacement/skirmish role and versioned generator inputs/limits.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** Authored progression experience and an approved generation scope.
- **Status:** BLOCKED — no approved generator contract.
- **Implementation:** No generator found in browser modules. JSON and combat seeds do not generate terrain.
- **Affected artifacts:** docs/roadmap.md; docs/levels/README.md; campaign/definition.js; issue38.
- **Decisions:** Optional stage; authored campaign may ship without it.
- **Alternatives rejected:** Treating all JSON content as procedural; automatically selecting generator architecture or caves/overhangs.
- **Validation:** Code/catalogue inspection; no generated-level implementation or qualification evidence.
- **Remaining work:** Obtain an explicit product decision if revived.
- **Known issues:** No additional issue established; shared risks above still apply.
- **Next action:** Remain parked.

## T11

- **Identity:** T11 — Qualify generated missions if selected
- **Objective:** Qualify generated candidates only if generation is selected.
- **Intent:** Prevent a future generator from shipping unreachable or unfair missions.
- **Requirements:** Shared engine, stable generated identities, separate layout/combat seeds and transparent outcome/cost limits.
- **Acceptance criteria:** Validated candidates demonstrate declared traversal/firing/capture criteria; failed/unfinished trials are reported, retry does not reroll silently.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** T10; stable accepted mission schema and shared mechanics.
- **Status:** BLOCKED — prerequisite T10 is unapproved and unimplemented.
- **Implementation:** No qualification pipeline exists for generated missions.
- **Affected artifacts:** campaign/definition.js and existing benchmark patterns are possible reuse, not a built generator pipeline.
- **Decisions:** A campaign release does not require procedural content.
- **Alternatives rejected:** Assuming schema validity equals playability or balance.
- **Validation:** UNVERIFIED: no generated candidates or tests.
- **Remaining work:** T10 decision and implementation, then bounded qualification work.
- **Known issues:** No additional issue established; shared risks above still apply.
- **Next action:** Remain parked; do not begin framework work.

## T12

- **Identity:** T12 — Complete mobile campaign release
- **Objective:** Qualify and publish the agreed mobile campaign release.
- **Intent:** Make the accepted game usable on the real target device with traceable source.
- **Requirements:** CP-04/06, UI/fullscreen, QA, release discipline and issues31/33; no automatic merge.
- **Acceptance criteria:** Accepted scope, applicable tests/screenshots/independent review, user acceptance, main CI and Pages at exact source; record physical Safari/Home Screen limitations honestly.
- **Constraints:** Inherit shared constraints above; no automatic merge or unverified release claims.
- **Dependencies:** Accepted B7/T6/T9 scope; optional generation is not required.
- **Status:** PARTIALLY_COMPLETE — published baseline verified; expanded release/device checklist incomplete.
- **Implementation:** Menu/progression/touch/fullscreen fallback and Pages are implemented; d7101a8 published. New repair/integration/maps are absent.
- **Affected artifacts:** docs/campaign.html; ui/ modules; .github/workflows/browser-tests.yml; docs/quality/control-testing.md; production URL in checkpoint.
- **Decisions:** A preview, commit, CI run and accepted production deployment are separate states. Use GitHub Pages, not the old CDN preview as canonical production.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** Published178 unit/139 browser and Pages logs verified from GitHub. Formal physical Safari/Home Screen checklist remains UNVERIFIED; old V1 review explicitly retains gaps.
- **Remaining work:** Complete authorized feature stories, applicable fresh browser/device acceptance, explicit merge acceptance and verified publication.
- **Known issues:** Menu v2.2.0 is not a unique build identifier. GitHub Project and release issue stages are stale; verified source/deploy evidence takes precedence.
- **Next action:** Do not declare the final expanded Campaign released now.

## B8

- **Identity:** B8 — Operational recovery and restart checkpoint
- **Objective:** Consolidate state and stop at a verified recovery checkpoint.
- **Intent:** Make project continuity independent of this conversation.
- **Requirements:** Current operational user request: preserve all work; enrich every node/subtask, reconcile reality, diagnose failures, persist hygiene and fresh-agent audit.
- **Acceptance criteria:** Original refs/content/index preserved; all records have required fields; checkpoint links validate; independent recovery audit has no material gap; no feature development.
- **Constraints:** No gameplay source/tests changed; no destructive Git, force init, reset, worktree deletion or automatic merge.
- **Dependencies:** All pre-existing nodes/evidence are inspected; no feature completion prerequisite.
- **Status:** VERIFIED_COMPLETE — operational recovery only; feature work remains suspended.
- **Implementation:** Preservation snapshot, evidence/archive copies, WIP patch and known-failure diagnostic are written. All21 nodes and31 existing subtasks are enriched; checkpoint, permanent hygiene, validator and independent recovery audit are retained. No feature fixes were applied.
- **Affected artifacts:** docs/project/recovery-checkpoint.md; .work-dag/dag.json and node-context.md; work-item-crosswalk.md; recovery-findings.md; docs/quality/recovery-evidence/; scripts/verify-recovery.py.
- **Decisions:** Operate only in docs/operational-recovery; originals remain untouched. Original live root DAG was imported byte-for-byte once; branch copies are now preserved snapshots.
- **Alternatives rejected:** UNKNOWN: no additional rejected approach established for this scoped node.
- **Validation:** Fresh independent recovery audit PASS in docs/quality/recovery-evidence/independent-recovery-audit.md; strict preservation/structure/archive/patch checks PASS and16 DAG tests PASS. Final gate is recovery-validation.json plus the recovery Git log. Post-commit proof: /workspace/recovery-preservation/operational-reset/final-committed-validation.json. The feature diagnostic remains FAIL_KNOWN_BLOCKER, intentionally.
- **Remaining work:** None within operational recovery. B7 and other features remain incomplete and paused; no merge, publication or conversation-memory reset is claimed.
- **Known issues:** GitHub mutation failures are historical/ambiguous; this recovery does not retry external writes or claim context was physically cleared.
- **Next action:** STOP. A fresh session loads the checkpoint; only on renewed feature instruction resume B7 with its missing regression, preserving WIP.

## B9

- **Identity:** B9 — Publish fresh-session bootstrap and agent workflow
- **Objective:** Push the durable handoff and supply a minimal new-session entry prompt.
- **Intent:** Let a clean session acquire required access, read real build instructions and coordinate multiple scoped agents without this chat.
- **Requirements:** Latest user request: publish current state; keep repeated workflow instructions in supporting files; ensure necessary build/config reads; provision native agents and request missing access.
- **Acceptance criteria:** Remote handoff SHA equals local committed HEAD; required entry/build/config paths exist; Cloud-safe temporary config discovers Campaign tests; scoped fresh review has no blocking instruction gap; originals and feature WIP preserved.
- **Constraints:** Documentation/bootstrap/publication only; do not resume B7, merge, change production settings or install/upgrade game dependencies. One tracking writer and bounded native agent team; credentials stay out of prompts/artifacts.
- **Dependencies:** B8 and its preserved source/evidence; current package/Playwright/CI configuration; actual Git network/write access.
- **Status:** VERIFIED_COMPLETE — startup instructions reviewed, validated and published; no feature acceptance claimed.
- **Implementation:** session-bootstrap.md defines acquisition, mandatory reads, capability/access probes, team roles and preserved-WIP resumption. build-and-test.md documents static serving, lockfile/Node/Chromium prerequisites and complete temporary Cloud port override. Validator distinguishes absent original backup identity from a new clone reusing an old path.
- **Affected artifacts:** AGENTS.md; docs/project/session-bootstrap.md; docs/quality/build-and-test.md; docs/project/recovery-checkpoint.md; .work-dag/dag.json and node-context.md; scripts/verify-recovery.py; docs/quality/recovery-evidence/bootstrap-validation.json and bootstrap-review.md (added after execution/review).
- **Decisions:** Startup prompt contains only locator/entry/resumption authorization. Runtime/access/build/agent procedures live in supporting files. Keep existing port8000 configuration; override all browser/server/readiness paths temporarily on Cloud.
- **Alternatives rejected:** Dumping the conversation or duplicating workflow rules in the prompt; asking for blanket admin credentials; pretending npm ci installs Chromium; reusing a managed listener; packaging recovery docs into the gameplay PR.
- **Validation:** Source-only build auditor confirmed static build/Node22/Playwright1.56.1. bootstrap-validation.json records6 Campaign test discoveries (no browser execution), exact temporary port settings, missing-original-backup negative fixture and successful master-only-clone destination-refspec fixture. Fresh bootstrap-review.md PASS after corrected narrow-refspec fetch. Bootstrap content published as22cba6a4cf54cb5af32b570f88f36671b94ccf76, tree0979a417900a4795d048396dd14b1b92e1cd11f7 identical to reviewed local content. Native GitHub read confirmed the entry file. bootstrap-publication.json records transport fallback and publication evidence; final Git head contains the closeout.
- **Remaining work:** None for startup-instruction publication. Current session stops; a new session may resume B7 only under its explicit resumption instruction.
- **Known issues:** Git transport stalled after local commit; publication succeeded through native GitHub Git-data tools with a lease and identical tree. Original local commit is preserved on docs/operational-recovery-local-d517d44. Existing original absolute paths must not be treated as portable identity. No process/agent persists autonomously after session ends.
- **Next action:** STOP and supply repository/branch/entry locator plus new-session resumption authorization. Next feature node remains B7.
