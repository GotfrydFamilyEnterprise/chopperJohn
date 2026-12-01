# Recovery evidence

These are observations and preservation records, not a second implementation or task tree. Start with `docs/project/recovery-checkpoint.md` and the linked DAG node.

- `workspace-before.json`, `dag-before.snapshot.json` and `uncommitted-preservation.tar.gz` preserve the ten original worktrees' state and dirty/untracked work. The archive contains original paths under worktree names, including historical drafts/screenshots. Do not extract over a live checkout. Dependency symlinks are preserved without copying their targets.
- `issue48-files.json` and `issue48-working-changes.patch` identify the eight uncommitted feature files. The patch includes the new module and applies at the recorded d7101a8 base; it is not a committed or published feature.
- GitHub snapshots and `published-ci-summary.json` identify observed source, PR and deployment state. They are point-in-time evidence, not an assertion that remote state can never change.
- Unit/review logs are scoped historical evidence. `capture-blocker-current.json` records an independently repeated **known failure**, despite passing unit suites. Its diagnostic intentionally exits1 until that feature defect is fixed.
- `external-evidence-index.json` inventories preserved external raw studies. `pr45-corrected-summary.json` retains the corrected study summary; old matrices are historical research, not current Campaign acceptance.
- `recovery-validation.json` and `independent-recovery-audit.md` record recovery verification. The audit file is added only after the separate fresh reviewer finishes.

Run `python3 scripts/verify-recovery.py --strict-preservation --final` in the original recovery environment. In a later clone without the original worktrees, omit `--strict-preservation`; preservation unavailable there is explicitly UNVERIFIED. Archive hash and structural checks remain executable. Full external originals are at the backup directory recorded in the manifest.

The exact WIP patch includes a blank context line whose literal prefix is a space; preserve those bytes. Text whitespace validation excludes only `issue48-working-changes.patch` for that reason. The patch is separately checked against its exact source base.

B9 startup evidence is in `bootstrap-validation.json` and `bootstrap-review.md`: configuration discovery and portability checks, not gameplay qualification. Publication evidence is recorded separately after a successful push.
