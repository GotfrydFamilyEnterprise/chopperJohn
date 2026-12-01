# Issue46 independent adversarial review

Review scope: branch `feature/46-playable-assaults`, compared with merged base `b2b91c8d4af2c6919cc0cc338a2b74343580d599`. This review uses a separate reviewer context. The reviewer did not edit production source or repository tests, merge, publish, or deploy.

Read `AGENTS.md`, `docs/quality/adversarial-review.md`, the PL-09/10/11 and QA-01 requirements/acceptance, implementation status, complete adapter/HTML diff, actual `scene.js`, `combinedAssaultStudy.js`, `encounters.js`, the shared platoon/economy paths, and `tests/playable-assaults.spec.js`. Engine changes are outside this PR and none were present in the reviewed gameplay diff.

## Findings and disposition

- **PL-11 / invalid-setting controls — medium, corrected in reviewed source.** Original `setup()` changed classic/combined visibility before validating the seed, preserving the prior simulation with enabled advancement. Reproduction: advance a valid study, clear Seed, switch Study, then press Run or a manual step; visible settings and old simulation could disagree. The implementation now clears `valid`, stops running, disables advancement, gates the real Run/manual/animation handlers and recreates the simulation on valid correction (`scene.js:13`, `:16`, `:27`, `:29`, `:30`, `:35`). Independent actual-source adapter probes verify frozen time, disabled controls, no Run activation, then a fresh corrected classic/combined start. Final real-browser rerun of this correction is pending at this report snapshot.
- **PL-11 / camera test strength — medium evidence gap, correction in progress.** Original browser test clicked Zoom/Fit and dragged but did not assert resulting camera/scale. Independent source execution verifies Zoom increases scale, dragging changes camera and exits automatic framing, Fit restores automatic framing and clears Zoom, and none change simulation time. Final browser assertions for these effects remain pending at this report snapshot.
- **PL-11 / invalid initial URL — low presentation limit, controls corrected.** An initially invalid `?seed=` produces no simulation and the time label remains Loading until correction. The final frozen `draw()` now disables Run/+1s/+5s before returning for a null simulation. Error and correction instructions are available in settings, and Run/step handlers cannot advance a null simulation. This is not an accounting or simulation blocker (`scene.js:16`, `:25`).

## Independently executed checks

| Requirement | Result | Evidence |
|---|---|---|
| PL-10 / existing paid fixture, whole-force outcome and exact replay | **PASS** | Reviewer ran `node tests-unit/combined-assault-study.test.js`: all six assertions passed. Includes all layouts and both directions, ordinary paid 340-Supply acquisition, coordinated/staggered launch, surviving support capture after component loss, fixed/supplied replacements, pause/batching/invalid configurations and identical single-component release behavior. |
| PL-11 / actual adapter selectors, manual stepping and fresh reset | **PASS (source execution)** | `/workspace/playable-assault-artifacts/review-adapter.mjs` and `review-adapter.log`. Runs actual scene source and real imported Campaign/fixture code inside a minimal DOM stub. Exercises layout/release/defender/mirror/seed handlers, seed boundaries 0/4294967295, both mode transitions, disabled inactive selects, invalid-seed freeze and correction, manual +5s and identical reset replay. DOM stub is not browser/rendering evidence. |
| PL-11 / paid fixture parity and truthful displayed economics/strength | **PASS (source execution)** | Same independent probe runs mirrored + supplied + staggered support to 90 seconds and exactly compares `combinedAssaultResult` against a separately created direct fixture. Asserts actual displayed alive counts, attacker/defender spent and floored balances, ledger reconciliation, and living group strength/phase. |
| PL-11 / Zoom, pan and Fit | **PASS (source execution)** | Same probe invokes actual adapter pointer/button handlers and asserts scale/camera/auto/zoom changes with simulation time unchanged. |
| PL-09 / classic preservation and production hook boundary | **PASS (source inspection); browser evidence observed** | Classic still dispatches to unchanged `createEncounter`/`stepEncounter`; combined dispatches to the shared paid stepper. Hook object and interactions remain under explicit `testing` checks. Existing focused-browser artifact records classic cohesion/FOB and production hook checks. |
| QA-01 / real browser run before final review corrections | **PASS (observed artifact)** | `/workspace/playable-assault-artifacts/focused-browser.log`: 12 passed in 41.0s, including seven playable-assault cases and five prior cohesion cases. Inspected tests and log independently, rather than accepting an implementer summary. This artifact predates the final invalid-seed/camera changes. |
| PL-11 / current-source reviewer-owned real-browser execution | **UNVERIFIED** | Reviewer independently attempted installed Chromium; launch failed at `sandbox_host_linux.cc:41`, `shutdown: Operation not permitted`, before navigating. No browser PASS is attributed to that attempt. Final affected implementer/CI browser rerun remains pending. |
| QA-01 / diff hygiene and scope | **PASS at inspected snapshot** | `git diff --check` passed. Gameplay delta limited to existing lab adapter/HTML, with requirement/test/documentation/evidence additions. No combat, physics, Campaign policy, Unity, Flight School or fixture engine edits found. |

## Independent visual inspection

Inspected all six actual generated images with `view_image`:

- `docs/quality/evidence/playable-assault-portrait-assembly.png`
- `docs/quality/evidence/playable-assault-portrait-combat.png`
- `docs/quality/evidence/playable-assault-portrait-settings.png`
- `docs/quality/evidence/playable-assault-landscape-assembly.png`
- `docs/quality/evidence/playable-assault-landscape-combat.png`
- `docs/quality/evidence/playable-assault-landscape-settings.png`

**PL-11 mobile rendering: PASS for these captures.** Portrait 390×844 and landscape 844×390 controls fit; Run/+1s/+5s/Reset/Fit/Zoom are readable and unobscured. HUD shows both leaders with distinct counts/phases and actual expenditure/banks. Assembly shows paid troops in transit and unoccupied target; combat captures show actual infantry and projectile arcs. Portrait full Fit makes figures small, while Zoom yields visible figures. Portrait settings show all choices and disclosures within the scrollable panel; landscape shows the upper panel and Seed, with lower controls accessible through panel scrolling in browser evidence. These captures do not prove physical iPhone Safari behavior or deployment.

## Cross-feature assessment and recommendation

No remaining gameplay/accounting/source blocker found in this small adapter. The review does not claim that supplied defenses are solved, that a few fixed-seed captures prove general superiority, or that the research policy is enabled in Campaign. Whole-force outcome computation is inherited unchanged; the independent six-test module run includes real capture after a group is lost. The lab reports unfinished separately and preserves classic cases.

**Provisional recommendation: INSUFFICIENT EVIDENCE for merge/release** while final current-source browser rerun, final PR CI and public preview remain pending. Source/engine review and the inspected mobile captures pass within the stated limits. No automatic merge or deployment is authorized by this review. A final addendum should record the exact final test artifact and any corrections before closing the gate.

## Final frozen-source addendum

Independently reread frozen `scene.js` and `tests/playable-assaults.spec.js`; SHA-256 respectively:

- `b6591311858dfd92d4535d8019704f262976161483a8bfc4ff0406bc090d490d`
- `3b7ed0720788da1d76c299afe7c8e885a40585bff3dce718050c2acc65259c3f`

**PL-11/PL-09/QA-01 source and scoped negative review: PASS; no remaining blocking discrepancy.** The final source has one `validSettings` gate, invalid-input pause and explicit previous-battle notice, disabled advancement with no prior simulation, fresh reset with Zoom cleared, hidden-and-disabled inactive selects, unchanged shared-engine dispatch, and test-hook-only view introspection. There are no reviewed combat, economy, physics, fixture, or Campaign activation changes. `git diff --check` passes. The implementation-status entry accurately reports pending CI and the failed earlier assertion instead of claiming a final browser pass.

The independent VM adapter probe was rerun against that exact frozen source: **PASS**. The probe's sole naming adaptation was changing its assertions from the old snapshot field `lab.valid` to the finalized `lab.validSettings` in memory; no repository file was written. It again checks actual handlers, exact mirrored/supplied/staggered paid-fixture result at90s, displayed accounting/strength, invalid-state freeze, classic transitions, camera movement and reset replay. An initial attempt to load this in-memory probe from a data URL failed at Node import resolution before executing; rerunning with file-URL imports passed. Neither attempt modified production source.

Independently inspected `/workspace/playable-assault-artifacts/focused-browser-final.log`: **11 passed, 1 failed in44.0s**. Passing cases cover selectors/invalid blocking, all three exact-state paired-direction fixtures, genuine capture, supplied unfinished outcome, mobile camera assertions and all five classic regressions. The failure compares an observed pre-pause `1.2s` timestamp with post-click `1.3s`; it does not establish continued ticking after the pause handler. The frozen test now records time after awaiting the actual pause click, which is the correct assertion order. **That revised production Run/Pause browser test remains UNVERIFIED until CI executes it.** No pass is inferred from source inspection.

All six latest playable-assault screenshots were independently opened again after the corrected-input run. Mobile access/control/HUD assessment above remains **PASS**. Portrait settings contains a harmless duplicated attacker/defender sentence from the intermediate build; final frozen source contains only one copy. Current screenshots therefore establish rendering/access evidence, not byte-for-byte proof of final copy. Final CI artifacts can replace them without reopening engine review.

**Final recommendation at handoff: INSUFFICIENT EVIDENCE for merge/release solely because final current-tree browser CI and public preview are still pending; scoped source/negative/visual review PASS.** This is suitable for PR/preview review with those gates explicit. Physical Safari is unverified and outside this issue's scoped browser evidence. Reviewer authorship: all reviewer writes were under `/workspace/playable-assault-artifacts`; no repository/production source, test, or screenshot was edited by this reviewer.

## Independent final CI verification — gate closed

The reviewer independently fetched [PR47](https://github.com/GotfrydFamilyEnterprise/chopperJohn/pull/47), commit workflow runs, job steps, decoded job logs, artifact metadata and the remote final test source through the GitHub connector. This is direct observation, not reliance on the implementer's summary.

- PR head: `77a5a2e8d9083d7319b7236ab59a5eb63b10b9af`; PR remains open and unmerged. Local `HEAD` equals this commit and local tree equals `51fd87dc40ea9f57e3629cd68aab6559aa1a85c7`. Remote test source contains the corrected post-pause-click time sampling.
- [Browser acceptance run45544448039/job138970549874](https://github.com/GotfrydFamilyEnterprise/chopperJohn/actions/runs/45544448039/job/138970549874): completed **success**. Every returned setup, checkout, dependency, unit, browser and upload step completed successfully.
- Actual checkout log identifies merge commit `0011090f316396997d9070a15d5b11e3874b9dbc`, explicitly merging the final head `77a5a2e8...` into base `b2b91c8...`.
- Decoded unit log has21 suite totals `[3,10,6,7,8,4,2,33,4,7,4,10,24,5,5,7,13,6,4,10,6]`, summing to **178 tests**, with no nonzero failure count.
- Actual `npm test` log ends **139 passed (1.4m)**. This closes the final browser gate, including the revised normal-production Run/Pause assertion; the earlier local11/12 result is superseded for final acceptance by current-tree CI.
- Artifact `14990168923`, `mobile-browser-evidence`, is present, unexpired and associated with the same final head/run; digest `sha256:fa9580d8136c5a664b0ccf6b7def9f915e721d1b4704996b36894f327f72e17d`. Prior independently inspected local mobile captures remain the reviewer's visual evidence; no uninspected archive contents are claimed as visually reviewed.

**QA-01 and PL-11 final CI: PASS.** No remaining source, scoped negative-probe, browser-regression or inspected-visual blocker is identified. Public preview remains **UNVERIFIED** at this addendum: `/workspace/playable-assault-artifacts/preview-probe-retry.log` currently records a30-second initial-state wait timeout, so preview success is not inferred from CI or HTTP delivery. **Recommendation remains INSUFFICIENT EVIDENCE for merge/release pending only public-preview verification and the user's acceptance.** No merge or deployment action was performed by this reviewer.

## Independent hosted-preview evidence review — gate closed

Independently read `/workspace/playable-assault-artifacts/preview-verification.json`, `preview-verified.log`, and the actual `verify-preview.mjs`, then opened `/workspace/playable-assault-artifacts/preview-live-landscape.png` with `view_image`. This is observation of a separate real-browser probe's artifacts, not a claim that this reviewer launched that browser.

The probe opens the exact public commit-pinned normal route:

`https://raw.githack.com/GotfrydFamilyEnterprise/chopperJohn/77a5a2e8d9083d7319b7236ab59a5eb63b10b9af/docs/platoon-lab.html?study=combined&layout=two&seed=7001`

The verification records the same final URL, HTTP200 on the navigation response, both expected study/layout selections, absence of `window.platoonLabTest`, actual Run advancement, unchanged time across2seconds after the completed Pause handler, actual +5s advancement to6.2s, and no collected page/console/request errors. The script explicitly clicks the external-content notice's actual Open the page control before testing the game. Earlier interstitial/locator failures therefore do not describe a game-source failure and are superseded by the successful artifact.

The independently inspected hosted screenshot shows6.2s, four actual attackers versus three defenders, two sergeants at2/4 in rally,340/110 planned initial values, actual Spent100/110 and Bank51/41, normal paid assembly in transit, the unclaimed enemy FOB, and all six visible transport/camera controls. These values reconcile at6.2seconds with120 initial Supply,5/s income and normal25/60 purchases. This is actual hosted gameplay evidence, not a substitute static mockup.

The automation uses `ignoreHTTPSErrors:true` to bypass the execution environment's HTTPS proxy certificate failure. No credentials were used. It establishes scoped hosted functionality; it does not establish public certificate validation, physical Safari behavior, or a production/master deployment. Source/test SHA-256 remain exactly the frozen hashes recorded above.

**PL-11 / public review preview: PASS within these limits. Final scoped PL-11/PL-09/QA-01 review: PASS, with no blocking discrepancies. Recommendation: MERGE after the user's explicit acceptance of PR47.** The final CI and public-preview gates are now closed; prior pending recommendations above are historical and superseded. User acceptance is still pending, and this review performs or authorizes no automatic merge, Campaign policy activation, or production deployment.
