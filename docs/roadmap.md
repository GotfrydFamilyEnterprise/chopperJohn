# ChopperJohn product roadmap

The canonical execution hierarchy is `.work-dag/dag.json`, with verified node detail in `.work-dag/node-context.md`. Start fresh sessions at `docs/project/recovery-checkpoint.md`. This roadmap describes product intent, not a second status register. Original planning revisions are retained in `docs/project/history/`.

## Product objective

Retain the accepted helicopter feel, visible infantry/projectiles and horizontal mobile battlefield. Infantry and helicopters have complementary tactical roles. Rockets breach defenses; riflemen physically occupy buildings; capturing headquarters wins. Progression is represented by authored JSON missions, with increasing geography/threat complexity and a meaningful benefit from helicopter support. Keep ordinary unit/economy rules shared rather than inventing hidden level buffs.

## Active scope after the operational stop is lifted

1. **B7:** finish the reported rocket/capture-cap recovery, including its independently discovered explicit-order adoption failure. Preserve and validate the WIP rather than restarting it.
2. **T6:** integrate accepted research behavior into Campaign as an explicit, tested configuration/UI/runtime contract. Current source does not support a JSON doctrine field. Exact defaults need a recorded implementation decision; no further strength tuning is requested.
3. **T9:** add several authored JSON missions after mechanics/configuration are stable. Three was a proposed first pack, not explicit user-selected scope. Keep existing IDs/saves, valid footprints, actual traversal/fire/capture and general retry/next/completion behavior.
4. **T12:** qualify the agreed release with applicable browser/device evidence, independent review, user acceptance and exact-source GitHub Pages publication.

Current execution is operational recovery only; the numbered sequence is future intent. Source/merge/deploy facts are in node records and recovery evidence, not assumed from this plan.

## Deferred and optional work

- **T7** current-engine helicopter/balance experiments are parked because the user accepted play strength and prioritized integration/levels. Older mandatory-air-study wording is superseded as the critical path. Revisit only if renewed scope needs it.
- **T8** deliberate terrain-aware tactical decisions remain a separate future improvement. Existing slope walking, visibility, angled bullets and ballistic cover do not mean cover-seeking AI exists. Authored maps can reuse current primitives without first building new AI.
- **T10/T11** seeded generation and qualification require a separate product/design decision. Authored JSON and combat RNG are not procedural terrain generation. They are not required to ship an accepted authored campaign.

## Stable boundaries

Behavioral contracts remain in `docs/specs/requirements.md` and `acceptance.md`, with scoped changes/rationale in `decisions.md`. `docs/campaign/README.md` maps the current architecture/schema. Preserve Unity and Flight School, manually controlled Blue outside authorized paid platoons, ordinary resource/cap/weapon rules and real physical capture. No automatic merge or speculative completion from tests alone.

GitHub issues are the delivery backlog. Existing18 setup keys and13 historical V1 stories are reconciled in `docs/project/work-item-crosswalk.md` and attached to the same DAG. Old registry stages/dependencies are historical input; do not blindly synchronize them or create duplicate issues. The old ProjectV2 creation attempt failed, and current board existence is UNKNOWN.

## Historical context to retrieve only when relevant

- `docs/project/history/pre-recovery-local-roadmap.md` and `planning-pr39-roadmap.md`: original roadmap revisions, including superseded main/unmerged/critical-path claims.
- `docs/quality/`: bounded reports, negative outcomes and rejected tactics. The matrices are version-specific evidence, not proof of future Campaign balance.
- `docs/project/recovery-findings.md`: current discrepancies, failed approaches, confirmed execution problems and explicitly labeled hypotheses.

Keep every implementation issue small and observable, use a new branch, validate meaningful risks, record evidence and update the checkpoint before switching work items. Do not restart the project or redesign architecture to resolve a context/tooling failure.
