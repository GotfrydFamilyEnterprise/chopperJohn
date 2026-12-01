# Independent adversarial review — issue48 recovery

Review date:2026-11-29. Checkout `/workspace/chopperJohn-recovery`, base `d7101a8c3dbddc494a6914c77cee026dce4b1862`. Reviewer used a separate agent context, read AGENTS.md, requirements/acceptance/implementation-status, quality/adversarial-review.md, issue48 from GitHub and the actual eight-file working-tree change (including the new untracked assaultRecovery.js). No repository source/tests were edited by this reviewer. Root remains the only implementation writer.

Current disposition: **CHANGES REQUIRED**. One high-severity source blocker found; actual browser and mobile visual acceptance also remain **UNVERIFIED**.

## High: capture rifle can be diverted into an unfinished capped platoon

**FAIL — CP-02, PL-02, CAP-03 / issue48 explicit capture recruitment.** `docs/js/battlefield/ai/platoons.js` ordinary reuse candidate selection accepts any nearby `advance` rifle and `attach` overwrites its order. `recruitCaptureRifle` intentionally gives its new rifle `{role:'advance',captureReinforcement:true}`. These combine to erase the explicit capture order on the next tick.

Reproduction: create First assault with platoons enabled, commanders/weapons/flight/repairs disabled; clear units; buy one sergeant (3R2K composition); spawn14 friendly rockets at HQ; clear the test cooldown; execute buyCaptureRifle; step once. The rifle's `captureReinforcement` becomes undefined and it joins the sergeant's first rifle slot. Population stays15; the remaining required rifle slot cannot recruit at cap. The player's only capturing rifle waits in an unlaunchable platoon. This is a controlled setup, not a balance result.

Evidence: independently authored `/workspace/campaign-release-artifacts/recovery-independent-probes.mjs`, assertion at line33 fails with actual undefined versus expected true. Root was notified with reproduction and suggested exclusion from ordinary reuse candidates. Initial implementation's16 focused assertions all passed, so those assertions did not cover this interaction.

## Passing independent evidence

- **PASS — CAP-01, PL-02:** all12 map/team/tactic combinations (First assault/Ridgeline, blue/red, Assault/Siege/Spread) recover overshot formations and launch actual rockets with per-tick physical movement bounded by normal47-unit/s infantry speed. Objective remains the hostile HQ; launch does not itself capture it.
- **PASS — CP-02:** mirrored cap recruitment preserves a bound guard, retires exactly one field rocket, retains15 living units, and rejects repeated cooldown, invalid-faction and over-cap commands without snapshot mutation.
- **PASS — CP-02 / AA:** mirrored overshot ordinary launchers stop and launch a valid AA rocket at a reachable forward aircraft inside the world; physical backward recovery resumes after the aircraft dies.
- **PASS — objective selection:** broken enemy bases remain unresolved objectives; owned bases are excluded; equal-distance ties choose the mirrored forward convention.
- **PASS — focused executable suite:** independently ran `node tests-unit/campaign.test.js`:16/16 assertions pass, including mirrored normal HQ purchase/guard bypass, factory/funds/pause/result/cooldown failure paths, real post-recovery HQ capture, and unchanged result freeze.
- **PASS — full module regression:** independently ran `npm run test:unit` through successful exit0:187 assertions across21 suites,0 failures. Full log: `/workspace/campaign-release-artifacts/recovery-independent-unit.txt`. The new independent adoption probe still fails and is not part of those187 assertions.
- **PASS — source constraints:** the repair does not change weapon damage/range/HP, Supply prices/income/cooldown/cap, helicopter stats, terrain geometry, Flight School or Unity. The capture action invokes the shared purchase primitive with a normal HQ factory and emits zero-refund retirement. Ordinary rocket support is movement only; rocket capture eligibility remains unchanged.
- **PASS — cache path, source inspection:** Campaign HTML→scene→world/platoons→assaultRecovery imports use2.2.1 for modified modules. Unchanged dependencies retain2.2.0. Actual cache/network behavior awaits browser execution.

## Unverified gates and scope

**UNVERIFIED — QA-01 / mobile visual criteria:** no local browser execution or screenshots were performed by this reviewer. Root reported browser permission transport stalled before execution. No browser PASS is inferred from Node tests or source inspection. GitHub CI/current-source screenshots must be inspected before changing this disposition to a merge recommendation.

Not a new campaign balance study, natural-play victory guarantee, historical matrix revalidation, deployed-site verification or physical iPhone Safari acceptance. No merge/publication performed. This review does not claim exhaustive unrelated FOB animation/cover/rendering revalidation.
