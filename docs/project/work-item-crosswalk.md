# Existing work-item crosswalk

These records enrich the18 existing roadmap keys and13 named historical V1 stories. They do not add another execution tree. Parent DAG sections in `.work-dag/node-context.md` link here; `.work-dag/dag.json` retains the hierarchy/cursor. Registry `stage` and older dependencies are preserved as historical setup inputs, not current execution commands. No sync script should apply them without rechecking user scope and GitHub state.

Classification is scoped and conservative. Historical code presence and overall CI do not prove every old story-specific manual criterion. UNKNOWN/UNVERIFIED are intentional. All current feature development is suspended during operational recovery.

## roadmap-leader-cohesion

- **Identity:** roadmap:leader-cohesion — Keep the sergeant physically with the fighting platoon (existing issue16)
- **Objective:** The leader remains near the joined fighting cohort and supports bounded capture movement rather than parking far behind.
- **Intent:** Supports existing DAG T6 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-07; ai/platoons.js and ai/platoonManeuvers.js; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Compact fighting slots remain within220 units; capture movement obeys a280-unit leash. Leader target band240 accommodates every supported survivor composition; physical movement never teleports. Above-threshold rifle casualties cannot immobilize a rocket-heavy surviving group. Preserve ordinary unit health, weapon ranges, terrain walking, gait and guard posts.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Keep physical role offsets, leader median band240 and280 capture leash.
- **Dependencies:** Original registry: none. Current parent: T6.
- **Status:** VERIFIED_COMPLETE — registry stage In review is historical, not the verified classification.
- **Implementation:** Baseline cohesion is merged in PR14 and remains in main.
- **Affected artifacts:** PL-07; ai/platoons.js and ai/platoonManeuvers.js; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Keep physical role offsets, leader median band240 and280 capture leash.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Local v2.2 implementation and evidence are on feature/sergeant-platoons (implementation commits1e38337,49a30ee,ef06569). PR #14 currently still exposes its earlier v2.1 head; pushing final v2.2 is tracked separately. 158 module assertions and648 final controlled simulation rows pass; final browser/visual/release gates remain open. Do not mark Done solely from source implementation. Requirements PL-07; exhaustive6825 cohort geometries,216 physical roster lifecycles and10 casualty cohorts pass”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue16 is open at observation.
- **Remaining work:** No scoped implementation work; preserve the baseline while fixing B7.
- **Known issues:** Original issue16 is still open despite merged source; issue-state cleanup is separate.
- **Next action:** No new cohesion redesign.

## roadmap-retreat-regroup

- **Identity:** roadmap:retreat-regroup — Withdraw at60% strength and regroup before resuming at80% (existing issue17)
- **Objective:** A depleted platoon withdraws together, rebuilds physically and makes a deliberate second attack.
- **Intent:** Supports existing DAG T6 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-08; ai/platoonManeuvers.js; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Trigger at60% or less combat-ready roster strength, including the leader and excluding incoming replacements. Choose a fixed rear regroup point or eligible friendly cover; no free health, damage or speed bonus. Regroup in actual individual positions for at least6s; resume only at80% or more assembled strength. Handle repeated losses, all supported roster sizes, pause, results, reset and leader death.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. These thresholds were explicitly selected by the user.
- **Dependencies:** Original registry: leader-cohesion. Current parent: T6.
- **Status:** VERIFIED_COMPLETE — registry stage In review is historical, not the verified classification.
- **Implementation:** 60% retreat/80% resume after6s physical assembly is implemented.
- **Affected artifacts:** PL-08; ai/platoonManeuvers.js; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** These thresholds were explicitly selected by the user.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Local v2.2 implementation and evidence are on feature/sergeant-platoons (implementation commits1e38337,49a30ee,ef06569). PR #14 currently still exposes its earlier v2.1 head; pushing final v2.2 is tracked separately. 158 module assertions and648 final controlled simulation rows pass; final browser/visual/release gates remain open. Do not mark Done solely from source implementation. Requirements PL-08; threshold and larger-roster deadlocks have independent regression evidence”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue17 is open at observation.
- **Remaining work:** No new retreat tuning authorized.
- **Known issues:** Do not equate queued/incoming replacements with combat-ready strength.
- **Next action:** Keep existing thresholds and read affected tests before changing lifecycle.

## roadmap-paid-lifecycle

- **Identity:** roadmap:paid-lifecycle — Preserve paid resupply, leader-loss cancellation and combat/capture safeguards (existing issue18)
- **Objective:** Cohesion and retreat use the existing fair economy and shared combat rules.
- **Intent:** Supports existing DAG T6 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-01–03; ai/platoons.js and economy/supply.js; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Each casualty or capture detachment queues one same-type paid HQ replacement at25/60 Supply. Respect2s cooldown,15-unit cap and insufficient-funds queues;2× catch-up ends on joining. Leader death stops platoon resupply and retains already-paid survivors. Retreat and incoming joining cannot silently override capture rules; legitimate priority AA and ordinary rifle fire-walk remain. Ordinary blue units remain manual outside explicitly deployed platoons.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Blue automatic buying is limited to explicit platoon commissioning.
- **Dependencies:** Original registry: retreat-regroup. Current parent: T6.
- **Status:** VERIFIED_COMPLETE — registry stage In review is historical, not the verified classification.
- **Implementation:** Original paid lifecycle/leader-loss semantics are implemented.
- **Affected artifacts:** PL-01–03; ai/platoons.js and economy/supply.js; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Blue automatic buying is limited to explicit platoon commissioning.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Local v2.2 implementation and evidence are on feature/sergeant-platoons (implementation commits1e38337,49a30ee,ef06569). PR #14 currently still exposes its earlier v2.1 head; pushing final v2.2 is tracked separately. 158 module assertions and648 final controlled simulation rows pass; final browser/visual/release gates remain open. Do not mark Done solely from source implementation. Requirements PL-01/03/07/08; no hidden stat buffs”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue18 is open at observation.
- **Remaining work:** B7 is a new explicit-order interaction, not proof that all baseline lifecycle work is absent.
- **Known issues:** The original contract does not specify the proposed new retirement command.
- **Next action:** Fix B7 without weakening cap/cost/guard rules.

## roadmap-tactical-lab

- **Identity:** roadmap:tactical-lab — Deliver the JSON-driven playable platoon tactics laboratory (existing issue19)
- **Objective:** Make isolated forces, doctrines and base interactions visible and reproducible.
- **Intent:** Supports existing DAG B6 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-09/11; platoons/scene.js and docs/platoon-lab.html; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Load a validated JSON catalog with smaller/equal/larger independent forces and empty/staffed/supplied FOBs. Offer3R2K,4R1K and2R3K attackers, doctrines, seed and mirrored sides with fresh reset. Use the same Campaign units, projectiles, damage, cover, breach/capture and Supply primitives. Provide horizontal mobile controls and actual button/select test hooks only under?test. Label scenario grants, fixed-force versus paid-resupply modes and legacy comparison honestly.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Scenario grants versus paid assembly must stay labeled.
- **Dependencies:** Original registry: leader-cohesion, retreat-regroup. Current parent: B6.
- **Status:** VERIFIED_COMPLETE — registry stage In review is historical, not the verified classification.
- **Implementation:** Classic JSON fixtures and paid comparison mode are both implemented.
- **Affected artifacts:** PL-09/11; platoons/scene.js and docs/platoon-lab.html; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Scenario grants versus paid assembly must stay labeled.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Local v2.2 implementation and evidence are on feature/sergeant-platoons (implementation commits1e38337,49a30ee,ef06569). PR #14 currently still exposes its earlier v2.1 head; pushing final v2.2 is tracked separately. 158 module assertions and648 final controlled simulation rows pass; final browser/visual/release gates remain open. Do not mark Done solely from source implementation. Requirements PL-09; docs/platoon-lab.html and docs/platoon-lab/encounters.json”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue19 is open at observation.
- **Remaining work:** No new lab feature required for this recovery.
- **Known issues:** Do not enable hooks on ordinary URLs.
- **Next action:** Use shared stepper and real handlers.

## roadmap-controlled-study

- **Identity:** roadmap:controlled-study — Publish the controlled, Supply-aware platoon comparison and findings (existing issue20)
- **Objective:** Determine where grouping helps or hurts without confusing formation effects with more spending or troops.
- **Intent:** Supports existing DAG B4 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-10; docs/quality/cohesion-tactics-study.md and monte-carlo-assaults.md; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Compare matched initial units, positions, HP, seed and purchase settings within each controller comparison. Record outcomes, stop times, breach/capture, survivor value, HP, additional Supply and retreat/regroup/resume. Separate fixed-force cases from paid replacement cases, unequal force values and preassembly grants. Report paired mirrors separately from independent seeds and preserve discordant outcomes. Publish readable filterable results, raw evidence and both positive and negative findings.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Different study packages/versions must not be pooled or called current universal superiority.
- **Dependencies:** Original registry: tactical-lab. Current parent: B4.
- **Status:** VERIFIED_COMPLETE — registry stage In review is historical, not the verified classification.
- **Implementation:** Controlled evidence and later paid studies are merged, with negative findings.
- **Affected artifacts:** PL-10; docs/quality/cohesion-tactics-study.md and monte-carlo-assaults.md; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Different study packages/versions must not be pooled or called current universal superiority.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Local v2.2 implementation and evidence are on feature/sergeant-platoons (implementation commits1e38337,49a30ee,ef06569). PR #14 currently still exposes its earlier v2.1 head; pushing final v2.2 is tracked separately. 158 module assertions and648 final controlled simulation rows pass; final browser/visual/release gates remain open. Do not mark Done solely from source implementation. Requirements PL-10;648 runs,8 exact independent replays and108 report-card audits pass. No staffed or supplied FOB capture was demonstrated by the tested five-person forces”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue20 is closed at observation.
- **Remaining work:** No new balance matrix: user paused further tuning.
- **Known issues:** Old648-row cohesion and later240-row experiments are different studies.
- **Next action:** Read the exact report/version only if affected.

## roadmap-browser-finish

- **Identity:** roadmap:browser-finish — Finish retreat/regroup browser validation and mobile screenshots (existing issue21)
- **Objective:** Close the remaining real-browser acceptance gap before v2.2 release.
- **Intent:** Supports existing DAG T12 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-07–10/QA-01; tests/platoon-cohesion.spec.js; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Run the corrected async-readiness and isolated retreat fixture through real Playwright browser controls. Verify physical withdrawal, regroup status, no fixed-case free recruitment, portrait/landscape bounds and screenshot fidelity. Keep the158 passing module checks and full existing browser regressions green. Retain failed attempts as diagnostics; record final executed results accurately.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Retain failed attempts; report executed evidence accurately.
- **Dependencies:** Original registry: leader-cohesion, retreat-regroup, tactical-lab. Current parent: T12.
- **Status:** VERIFIED_COMPLETE — registry stage In progress is historical, not the verified classification.
- **Implementation:** Corrected readiness/retreat browser cases and mobile screenshots were completed for the baseline.
- **Affected artifacts:** PL-07–10/QA-01; tests/platoon-cohesion.spec.js; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Retain failed attempts; report executed evidence accurately.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “First full browser run128PASS/1FAIL; corrected focused attempt4PASS/1FAIL. Failures were test readiness/scenario assumptions; the latest fixture correction still needs an executed retest. Four inspected captures pass, three retreat/regroup captures remain pending”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue21 is closed at observation.
- **Remaining work:** Future source changes need affected checks, not repetition of all historical experiments.
- **Known issues:** Historical158 test target was not a permanent suite-size requirement.
- **Next action:** Reuse bounded browser regressions.

## roadmap-independent-acceptance

- **Identity:** roadmap:independent-acceptance — Finalize adversarial review and mobile acceptance for v2.2 (existing issue22)
- **Objective:** A fresh reviewer challenges the actual behavior and evidence before user acceptance.
- **Intent:** Supports existing DAG T12 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: PL-07–10; docs/quality/cohesion-adversarial-review.md; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Map PL-07–10 to PASS/FAIL/UNVERIFIED with exact tests, traces and inspected screenshots. Inspect actual retreat/regroup mobile captures plus Campaign status, capture and report views. Resolve blocking discrepancies and distinguish supplied execution from reviewer-owned execution. Keep physical Safari/Home Screen checks explicitly UNVERIFIED until performed; do not invent merge approval.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Reviewer-owned execution and inspected implementer execution are distinct evidence.
- **Dependencies:** Original registry: browser-finish, controlled-study. Current parent: T12.
- **Status:** VERIFIED_COMPLETE — registry stage Ready is historical, not the verified classification.
- **Implementation:** Historical reviewer evidence and scoped source acceptance exist; newer studies have separate reviews.
- **Affected artifacts:** PL-07–10; docs/quality/cohesion-adversarial-review.md; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Reviewer-owned execution and inspected implementer execution are distinct evidence.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Independent source/data review currently finds no remaining source blocker. Formal recommendation remains INSUFFICIENT EVIDENCE pending browser/visual/publication gates”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue22 is closed at observation.
- **Remaining work:** Physical Safari remains explicitly UNVERIFIED under issue31.
- **Known issues:** A merged feature does not erase device evidence gaps.
- **Next action:** Obtain a fresh reviewer for the next stable feature; current task has its own audit.

## roadmap-release-v22

- **Identity:** roadmap:release-v22 — Publish the validated v2.2 preview and update PR14 (existing issue23)
- **Objective:** Make the validated build playable and reviewable before production acceptance.
- **Intent:** Supports existing DAG T12 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: SYS-05/QA; PR14 release and current Pages baseline; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Commit current v2.2 source, final tests and reviewed evidence; push them to PR #14. Publish and verify public Campaign, tactics-lab and results URLs with correct version/provenance. Provide concise mobile review instructions and known limitations. Keep preview publication distinct from production; do not merge automatically.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Use normal GitHub Pages as canonical; third-party previews are not production.
- **Dependencies:** Original registry: browser-finish, independent-acceptance. Current parent: T12.
- **Status:** PARTIALLY_COMPLETE — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Accepted source and production Pages exist; original separate preview/issue closure provenance is not fully reconciled.
- **Affected artifacts:** SYS-05/QA; PR14 release and current Pages baseline; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Use normal GitHub Pages as canonical; third-party previews are not production.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Public preview is currently v2.1; PR14 is open/unmerged at b8aed58. Do not label v2.2 released yet”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue23 is open at observation.
- **Remaining work:** Reconcile issue23 against its own evidence without republishing unchanged code or asserting device acceptance.
- **Known issues:** Original preview provenance differs from current deployed source; do not revive obsolete Sites/CDN URLs.
- **Next action:** Link source/CI/deployment records; mark any missing old preview verification UNKNOWN.

## roadmap-production-v22

- **Identity:** roadmap:production-v22 — Accept v2.2 on mobile, merge PR14 and verify GitHub Pages (existing issue24)
- **Objective:** Ship the accepted build to main/production with actual live-version verification.
- **Intent:** Supports existing DAG T12 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: CP-04/QA; PR14 and source/deploy metadata; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Complete mobile review and reconcile any remaining blocking acceptance findings. Obtain explicit user authorization before merging PR #14. Verify required CI, perform the approved merge and verify the GitHub Pages deployment. Record production source commit, workflow result, live version and playable URL; close release issues only with evidence.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Keep source release completion separate from the broader planned device gate.
- **Dependencies:** Original registry: release-v22, physical-mobile, independent-acceptance. Current parent: T12.
- **Status:** PARTIALLY_COMPLETE — registry stage Backlog is historical, not the verified classification.
- **Implementation:** PR14 and subsequent releases are merged/published; full recorded physical-mobile prerequisite is still missing.
- **Affected artifacts:** CP-04/QA; PR14 and source/deploy metadata; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Keep source release completion separate from the broader planned device gate.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry quotation (superseded status, retained for provenance): “Current production/master remains the previous release; no merge authorization for v2.2 has been given”. Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue24 is open at observation.
- **Remaining work:** Record missing device evidence or an explicit scope change; do not undo accepted releases.
- **Known issues:** Issue24 remains open; historical user play approval is not a complete device/browser/version checklist.
- **Next action:** Use issue31 for actual-device verification when authorized.

## roadmap-defended-base-balance

- **Identity:** roadmap:defended-base-balance — Find viable, balanced assaults against staffed FOBs (existing issue25)
- **Objective:** Address the demonstrated defended-base stalemate without erasing the defensive advantage.
- **Intent:** Supports existing DAG T6 and release proposal v2.3 — Defended-base and combined-arms balance.
- **Requirements:** Functional/nonfunctional: PL-10/CAP; B1/B2/B4/B5/B6; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Retain the current fixed/supplied FOB baselines and define success/cost/duration metrics before tuning. Compare additional assault sizes/mixes, screened rockets and regroup strategies using real paid troops. Demonstrate feasible capture routes and their costs; keep rocket-only breach and rifle-required capture. Select changes from repeatable evidence and report tradeoffs rather than forcing every five-person attack to win.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. User accepted strength and stops more tuning for now.
- **Dependencies:** Original registry: controlled-study. Current parent: T6.
- **Status:** PARTIALLY_COMPLETE — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Paid research and playable comparisons exist, but accepted behavior is not promoted into Campaign and B7 remains blocked.
- **Affected artifacts:** PL-10/CAP; B1/B2/B4/B5/B6; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** User accepted strength and stops more tuning for now.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue25 is open at observation.
- **Remaining work:** B7, then scoped Campaign integration; exact default policy/recipe needs a recorded implementation decision.
- **Known issues:** Do not demand a single platoon beat supplied FOBs; no new success-rate gate was approved.
- **Next action:** Resolve the explicit capture-order blocker.

## roadmap-air-ground-coordination

- **Identity:** roadmap:air-ground-coordination — Measure helicopter support with cohesive platoons against FOBs and HQs (existing issue26)
- **Objective:** Measure the combined-arms benefit and support burden after the new ground command behavior.
- **Intent:** Supports existing DAG T7 and release proposal v2.3 — Defended-base and combined-arms balance.
- **Requirements:** Functional/nonfunctional: CP-05; current aircraft/AA modules; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Use actual flight/fire controls, ammo, rearm/repair, paid aircraft replacement and enemy AA. Compare no, limited and sustained support under matching purchase policies and stated seeds. Track actual capture times, Supply, aircraft rounds/sorties and platoon survival. Preserve helicopter-first threat handling and launcher responsibility splits; make no universal necessity claim.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Earlier next-step mandate was superseded by user accepting play and choosing integration/levels.
- **Dependencies:** Original registry: defended-base-balance, release-v22. Current parent: T7.
- **Status:** BLOCKED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Older support experiments exist; new cohesive-engine paired support study was never implemented.
- **Affected artifacts:** CP-05; current aircraft/AA modules; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Earlier next-step mandate was superseded by user accepting play and choosing integration/levels.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue26 is open at observation.
- **Remaining work:** Only revisit with renewed user scope.
- **Known issues:** Do not present old pre-cohesion support data as current qualification.
- **Next action:** Remain parked.

## roadmap-robust-balance-study

- **Identity:** roadmap:robust-balance-study — Expand tactical sample sizes and investigate mirror sensitivity (existing issue27)
- **Objective:** Check whether the current three-seed advantages survive wider sampling.
- **Intent:** Supports existing DAG T7 and release proposal v2.3 — Defended-base and combined-arms balance.
- **Requirements:** Functional/nonfunctional: PL-10; old issue27 study proposal; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Predeclare targeted cases and seed counts, using at least20 independent seeds for critical balance decisions. Keep paired colors distinct from independent samples and investigate outcome-discordant pairs. Report uncertainty, unresolved outcomes, HP and resource efficiency at clearly stated stop conditions. Preserve current648 rows as a versioned baseline and regenerate report findings from fresh results.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. 20-seed critical-study rule is historical proposal context, not a demand to rerun matrices after user paused tuning.
- **Dependencies:** Original registry: controlled-study. Current parent: T7.
- **Status:** BLOCKED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Several bounded studies exist; this proposed broader critical-seed follow-up was not completed as a separate work item.
- **Affected artifacts:** PL-10; old issue27 study proposal; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** 20-seed critical-study rule is historical proposal context, not a demand to rerun matrices after user paused tuning.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue27 is open at observation.
- **Remaining work:** No current execution required.
- **Known issues:** No superiority claim may be manufactured from a few paired mirrors.
- **Next action:** Remain parked unless a new critical balance decision needs evidence.

## roadmap-adaptive-red-command

- **Identity:** roadmap:adaptive-red-command — Select red doctrine and objectives from observable battlefield conditions (existing issue28)
- **Objective:** Make enemy pressure more varied and purposeful without cheating or asymmetric prices.
- **Intent:** Supports existing DAG T6 and release proposal v2.3 — Defended-base and combined-arms balance.
- **Requirements:** Functional/nonfunctional: AI-05/PL; ai/redCommander.js and platoons.js; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Define deterministic observations for force composition, nearby threats, defenses and public positions. Compare doctrine/objective choices against fixed-policy baselines before enabling them. Retain garrison/emergency/AA purchase priorities and normal Supply/cooldown/cap. Keep blue provisioning manual except for explicitly authorized platoons.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Public observations only, normal money/cooldown/cap; no Blue auto-buy.
- **Dependencies:** Original registry: defended-base-balance, robust-balance-study. Current parent: T6.
- **Status:** NOT_STARTED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Red already commissions paid platoons with garrison/emergency priorities, but adaptive doctrine selection is not implemented.
- **Affected artifacts:** AI-05/PL; ai/redCommander.js and platoons.js; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Public observations only, normal money/cooldown/cap; no Blue auto-buy.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue28 is open at observation.
- **Remaining work:** If prioritized later, define one observable selector and compare it to a fixed baseline.
- **Known issues:** Fixed redStrategy assault is not an adaptive doctrine controller.
- **Next action:** Do not silently add adaptive AI during recovery/integration.

## roadmap-terrain-tactics

- **Identity:** roadmap:terrain-tactics — Add terrain-sensitive platoon and regroup scenarios (existing issue29)
- **Objective:** Test whether cohesion and retreat work across hills, valleys and reverse-slope cover.
- **Intent:** Supports existing DAG T8 and release proposal v2.4 — Terrain and campaign progression.
- **Requirements:** Functional/nonfunctional: TL/CP/PL; shared terrain and tactics fixtures; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Add validated JSON scenarios for uneven approach, crest defense and reverse-slope regroup. Use real surface travel, line of sight, angled bullets and height-dependent rocket trajectories. Verify leader/cohort proximity and paid reinforcement travel over slopes without teleportation. Compare matched doctrines and force values; document terrain-specific strengths and weaknesses.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. No unsupported terrain/stat advantages or teleportation.
- **Dependencies:** Original registry: release-v22, robust-balance-study. Current parent: T8. Active user scope does NOT require restarting paused balance/air trials first; see parent node.
- **Status:** NOT_STARTED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Terrain physics and labs exist, deliberate crest/cover/regroup policy does not.
- **Affected artifacts:** TL/CP/PL; shared terrain and tactics fixtures; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** No unsupported terrain/stat advantages or teleportation.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue29 is open at observation.
- **Remaining work:** Choose one bounded policy if requested after the current path.
- **Known issues:** The registry old dependency on more balance research is not the active user priority.
- **Next action:** Keep authored level work separate from speculative cover AI.

## roadmap-campaign-expansion

- **Identity:** roadmap:campaign-expansion — Expand the JSON campaign with measured progression and support demands (existing issue30)
- **Objective:** Add levels that require increasingly capable combined-arms play through configuration.
- **Intent:** Supports existing DAG T9 and release proposal v2.4 — Terrain and campaign progression.
- **Requirements:** Functional/nonfunctional: CP-01–06; campaign/definition.js, progress.js and catalogue; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Design new mission JSON and catalog progression with explicit objectives and fair starting resources. Keep retry, unlock/persistence, menu and existing missions working. Measure the benefit/cost of helicopter support and ground tactics across the proposed difficulty sequence. Avoid hidden level-specific HP, damage or income bonuses and unsupported claims of mandatory air support.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Several missions requested; three is a proposed pack size, not explicit user-selected count.
- **Dependencies:** Original registry: air-ground-coordination, terrain-tactics. Current parent: T9. Active user scope does NOT require restarting paused balance/air trials first; see parent node.
- **Status:** NOT_STARTED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Only two authored missions exist. No additional level files or completed pack.
- **Affected artifacts:** CP-01–06; campaign/definition.js, progress.js and catalogue; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Several missions requested; three is a proposed pack size, not explicit user-selected count.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue30 is open at observation.
- **Remaining work:** B7 and Campaign integration, then legal JSON/real playability/progression evidence.
- **Known issues:** Old air/terrain-research prerequisites were superseded as mandatory gates by user direction.
- **Next action:** Design one acceptance scenario for the first new authored mission.

## roadmap-physical-mobile

- **Identity:** roadmap:physical-mobile — Verify physical iPhone Safari and Home Screen gameplay (existing issue31)
- **Objective:** Close physical-device behaviors that desktop Chromium cannot prove.
- **Intent:** Supports existing DAG T12 and release proposal v2.2 — Cohesion and tactical lab.
- **Requirements:** Functional/nonfunctional: UI/FS/CP/QA; issue31; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Verify portrait/landscape controls, selection prevention and menu scrolling on an actual iPhone. Verify Safari fullscreen guidance and Add to Home Screen standalone launch. Play retreat/regroup, troop purchasing, helicopter controls and an actual capture. Record device/browser/version and evidence; do not substitute emulation for device verification.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Actual device/browser/version must be recorded; emulation is not a substitute.
- **Dependencies:** Original registry: release-v22. Current parent: T12.
- **Status:** NOT_STARTED — registry stage Backlog is historical, not the verified classification.
- **Implementation:** Emulated screenshots and user play remarks exist, not a recorded complete physical Safari/Home Screen checklist.
- **Affected artifacts:** UI/FS/CP/QA; issue31; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Actual device/browser/version must be recorded; emulation is not a substitute.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue31 is open at observation.
- **Remaining work:** Perform the specified physical checklist when a user/device session is available.
- **Known issues:** User reports are evidence of what they observed, not automated Safari coverage.
- **Next action:** Keep device claims UNVERIFIED.

## roadmap-issue-workflow

- **Identity:** roadmap:issue-workflow — Establish issue-driven delivery, project stages and roadmap maintenance (existing issue32)
- **Objective:** Use GitHub issues and a project as the operational backlog instead of scattered chat history.
- **Intent:** Supports existing DAG T5 and release proposal Delivery workflow.
- **Requirements:** Functional/nonfunctional: AGENTS/work-dag workflow; issue32 and local setup drafts; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Create/reuse a linked GitHub project with Backlog, Ready, In progress, In review and Done stages. Create linked work items with acceptance criteria, release, priority, dependencies and evidence. Add a repository roadmap and lightweight issue templates; keep existing work/history intact. Link PRs to issues; Done requires applicable validation and verified delivery, with no automatic merge.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Do not rerun setup/mutation scripts blindly; no duplicate issues, no automatic merge.
- **Dependencies:** Original registry: none. Current parent: T5.
- **Status:** PARTIALLY_COMPLETE — registry stage In progress is historical, not the verified classification.
- **Implementation:** Issues/milestones, templates and idempotent setup drafts exist. Saved CreateProjectV2 attempt failed; no project ID recorded.
- **Affected artifacts:** AGENTS/work-dag workflow; issue32 and local setup drafts; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Do not rerun setup/mutation scripts blindly; no duplicate issues, no automatic merge.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue32 is open at observation.
- **Remaining work:** Current external Project existence is UNKNOWN; resolve required access separately if board setup is requested.
- **Known issues:** Saved permission error is specific to CreateProjectV2, not proof all GitHub writes are denied.
- **Next action:** Use existing issues and the authoritative DAG; do not create a parallel tracker.

## roadmap-release-traceability

- **Identity:** roadmap:release-traceability — Make release verification and evidence links repeatable (existing issue33)
- **Objective:** Prevent code completion from being mistaken for a published release.
- **Intent:** Supports existing DAG T12 and release proposal Delivery workflow.
- **Requirements:** Functional/nonfunctional: SYS-05/QA; .github/workflows/browser-tests.yml; preserve actual movement/economy/roles, bounded claims and applicable independent acceptance.
- **Acceptance criteria:** Associate each release with issue scope, source commit, CI run, deployment and playable URL. Expose and verify the live version after accepted merge; report deployment failures accurately. Retain downloadable browser evidence and concise mobile review instructions. Keep experimental previews distinct from production and do not enable automatic merging.
- **Constraints:** Shared constraints in .work-dag/node-context.md apply. Same displayed v2.2.0 may span several commits; track source SHA.
- **Dependencies:** Original registry: issue-workflow, release-v22. Current parent: T12.
- **Status:** PARTIALLY_COMPLETE — registry stage Backlog is historical, not the verified classification.
- **Implementation:** CI artifacts and exact-source Pages records exist, but checklist/issue-state reconciliation is incomplete.
- **Affected artifacts:** SYS-05/QA; .github/workflows/browser-tests.yml; original registry docs/project/roadmap-plan.json and parent node.
- **Decisions:** Same displayed v2.2.0 may span several commits; track source SHA.
- **Alternatives rejected:** Do not convert a stale issue/stage or source-only merge into broader acceptance. Parent node records specific rejected experiments.
- **Validation:** Historical registry supplies no validation evidence (UNKNOWN). Current source/CI evidence and its scope: parent node and docs/quality/recovery-evidence/github-observation.json. GitHub issue33 is open at observation.
- **Remaining work:** Update scoped release records after future accepted work and verify publication rather than infer it.
- **Known issues:** Do not mark a source commit or passing job alone as deployed.
- **Next action:** Use exact head/run/deploy IDs in checkpoint and issue notes.

## v1-01

- **Identity:** V1-01 — Freeze numerical contracts (preserved historical story identifier)
- **Objective:** As a player, I want predictable helicopter and rocket rules before the scene changes.
- **Intent:** Historical decision-freeze plan; current specs/code overlays supersede old TBDs. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Current constants/roles and open decisions are explicit; no conflicting active numeric contract.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: design answers. Test: `H-CONTRACT` (configuration/schema/invariant checks and reviewer challenge). Current source/deployment dependencies are in R0/T12.
- **Status:** SUPERSEDED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Historical numeric/design snapshot is replaced by later accepted contracts; do not restore its obsolete values.
- **Affected artifacts:** docs/specs/requirements.md; docs/specs/decisions.md; docs/specs/v1-helicopter-plan.md
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-02

- **Identity:** V1-02 — Landed helicopter and helipad (preserved historical story identifier)
- **Objective:** As a player, I start beside blue HQ and can clearly see where to take off and return.
- **Intent:** Aircraft begins on a terrain-aligned pad without changing infantry resources. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Actual landed state, grounded hull/pad, ordinary100-hull initial asset, legal position and no phantom infantry.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-01. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/aircraft/helicopter.js; docs/js/battlefield/campaign/world.js; docs/js/battlefield/aircraft/helicopterRenderer.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-03

- **Identity:** V1-03 — Preserve flight feel (preserved historical story identifier)
- **Objective:** As a pilot, I use the familiar pitch, collective and TURN behavior in the larger battlefield.
- **Intent:** Carry accepted Flight School behavior into an isolated battlefield module. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Pitch/facing/inertia, ground/bounds and turn behavior agree with accepted flight baseline.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-02. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/aircraft/helicopter.js; docs/index.html; tests-unit/v1-helicopter.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-04

- **Identity:** V1-04 — Pilot controls and camera (preserved historical story identifier)
- **Objective:** As a player on a phone, I can fly and fire while the ground war stays understandable.
- **Intent:** Make flight/fire/turn usable in mobile orientations. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Real simultaneous controls and camera remain reachable; menu/pause/result/visibility release inputs; actual device coverage explicitly classified.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-03. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/ui/pilotControls.js; docs/js/battlefield/ui/battlefieldCamera.js; tests/v1-helicopter.spec.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-05

- **Identity:** V1-05 — Gun versus exposed infantry (preserved historical story identifier)
- **Objective:** As a pilot, I can pitch the helicopter to hit enemy soldiers with visible machine-gun rounds.
- **Intent:** Give the helicopter its approved enemy-only machine gun. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Correct cadence/projectile origin/bearing and enemy filtering; ordinary exposed hits, no friendly damage.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-03; record approved exposed damage in V1-01. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/combat/helicopterGun.js; tests-unit/v1-helicopter.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-06

- **Identity:** V1-06 — Gun versus protected guards (preserved historical story identifier)
- **Objective:** As a pilot, I can suppress a bunker but must overcome its protection.
- **Intent:** Keep bunker protection explicit while allowing approved helicopter penetration. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** 10% per-bullet protected hit for1HP, actual guard arrival/protection and normal exposed behavior; no structural bullet breach.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-05. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/combat/helicopterGun.js; docs/js/battlefield/combat/weapons.js; tests-unit/v1-helicopter.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-07

- **Identity:** V1-07 — Rocket airborne acquisition (preserved historical story identifier)
- **Objective:** As a pilot, enemy rocketeers become an observable threat while riflemen remain ground-only.
- **Intent:** Allow only rocket soldiers to engage aircraft and preserve ground duties. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** All-direction valid air shots, immediate higher threat, grouped2/3 air allocation with ground reservation/capability fallback, shared cooldown.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-03 and confirmed targeting policy. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/combat/rocketAllocation.js; docs/js/battlefield/combat/targetPriority.js; tests-unit/v1-helicopter.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-08

- **Identity:** V1-08 — Velocity interception/scatter/evasion (preserved historical story identifier)
- **Objective:** As a pilot, I must change my motion after launch rather than outrun a magically homing rocket.
- **Intent:** Reward changing speed after an unguided ballistic launch. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Observed velocity predicts a committed arc; distance scatter applies; no homing or future-input knowledge.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-07 and flight-model approval. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/combat/airInterception.js; docs/js/battlefield/combat/airRocketFlight.js; tests-unit/v1-independent-review.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-09

- **Identity:** V1-09 — Collision/range fuse/near bursts (preserved historical story identifier)
- **Objective:** As a player, I can see every rocket resolve consistently, even when it misses.
- **Intent:** Resolve ballistic hits and closest-approach bursts consistently. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** True2D hull collision20 damage, nearby burst5, max-range resolution, no double hit or friendly aircraft damage.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-08 and approved 20-direct/5-nearby hull damage and proximity policy. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/combat/airRocketFlight.js; docs/js/battlefield/combat/collision2d.js; tests-unit/v1-independent-review.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-10

- **Identity:** V1-10 — Hull/destruction/replacement (preserved historical story identifier)
- **Objective:** As a pilot, I understand my helicopter's condition and what happens when I lose it.
- **Intent:** Provide a finite aircraft lifecycle without stopping the ground battle. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Hull/death and at-least10s wait; current BAL overlay charges90 Supply for replacement and resets ordinary loadout.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-09 and lifecycle decisions. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/aircraft/helicopter.js; docs/js/battlefield/aircraft/aircraftSupport.js; tests-unit/air-balance.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-11

- **Identity:** V1-11 — Parked repair (preserved historical story identifier)
- **Objective:** As a pilot, I can return to base and restore a damaged helicopter without restarting the battle.
- **Intent:** Let landing on the pad restore the aircraft under actual parked conditions. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** 5HP/s only while alive, landed, stationary and on the pad; no airborne/dead repair; rearm follows current BAL rules.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-10; repair rate is approved at5 hull/s. Current source/deployment dependencies are in R0/T12.
- **Status:** IMPLEMENTED_UNVERIFIED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/js/battlefield/aircraft/helicopter.js; docs/js/battlefield/aircraft/aircraftSupport.js; tests-unit/v1-helicopter.test.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-12

- **Identity:** V1-12 — Preserve ground/economy rules (preserved historical story identifier)
- **Objective:** As a player, adding the helicopter does not break the existing battle.
- **Intent:** Prevent aircraft integration from rewriting the rest of the game. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Use CURRENT CP/TL/BAL contracts, not historical fixed50-degree/25-radius or unbudgeted replacement language.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: V1-02 through V1-11. Current source/deployment dependencies are in R0/T12.
- **Status:** SUPERSEDED — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Historical numeric/design snapshot is replaced by later accepted contracts; do not restore its obsolete values.
- **Affected artifacts:** docs/specs/requirements.md; docs/js/battlefield/campaign/world.js; docs/js/battlefield/economy/supply.js
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.

## v1-13

- **Identity:** V1-13 — Independent acceptance and release (preserved historical story identifier)
- **Objective:** As a mobile reviewer, I can try the complete feature and see honest validation results.
- **Intent:** Provide a traceable reviewable aircraft build and honest target-device evidence. Supports the existing published-aircraft baseline under R0/T12, not a new implementation queue.
- **Requirements:** Historical story in docs/specs/v1-helicopter-plan.md; current CP/TL/BAL/CAP/PL contracts override superseded numeric/budget/provisioning clauses. Functional behavior plus deterministic, isolated, mobile-observable code.
- **Acceptance criteria:** Applicable source/tests/screenshots, independent audit, user acceptance, exact-source CI/Pages and recorded physical Safari/Home Screen checks.
- **Constraints:** No reconstruction or retuning during recovery. Keep Flight School isolated, ordinary shared stats/accounting and no automatic merge.
- **Dependencies:** - Depends on: all stories; design decisions must be closed first. Current source/deployment dependencies are in R0/T12.
- **Status:** PARTIALLY_COMPLETE — code is present in published baseline; full original story-specific visual/manual acceptance was not requalified in recovery.
- **Implementation:** Corresponding aircraft/combat/UI modules and tests exist on master. The historical review records automated/inspected visual passes plus explicit remaining gaps.
- **Affected artifacts:** docs/quality/v1-helicopter-adversarial-review.md; docs/quality/recovery-evidence/github-observation.json; .github/workflows/browser-tests.yml
- **Decisions:** User selected arcing ballistic anti-air, any direction,100 hull,20 direct/5 near,10s minimum replacement wait and5HP/s parked repair; later BAL adds paid logistics and CP/TL changes ground integration.
- **Alternatives rejected:** Straight unguided anti-air was proposed but user selected ballistic arcs. No helicopter-fired rockets or hidden anti-air stat bonuses. Old free-replacement/fixed-ground-arc assumptions are superseded.
- **Validation:** Historical docs/quality/v1-helicopter-adversarial-review.md:77 final module checks,17 follow-up browser cases, existing full browser evidence inspected; complete visual checklist/physical Safari stayed UNVERIFIED. Current published baseline CI178/139 is additional aggregate evidence, not per-story manual proof.
- **Remaining work:** Do not rebuild implemented modules. Revalidate only affected criteria on future changes; collect any required actual-device/full visual evidence under T12.
- **Known issues:** Granular completeness of all historical acceptance bullets is UNVERIFIED. Some old plan decisions marked open were later settled; use current contracts.
- **Next action:** No new aircraft feature action during recovery. Resume only if a specific current defect or accepted scope requires it.
