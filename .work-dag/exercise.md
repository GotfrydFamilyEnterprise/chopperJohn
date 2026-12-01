# work-dag project exercise

PR36 merged as bfb3919fd012ce600bba28cec3b14e37489bfbc2 and canonical master refreshed to that exact commit.

All16 bundled Python tests passed against exact PR97f08c1 files; both GitHub PR checks passed.

- PASS: show --notes preserves state/history
- PASS: where preserves state/history
- PASS: log 10 preserves state/history
- PASS: export --markdown preserves state/history
- PASS: duplicate init refused without altering state
- PASS: cyclic dependency refused without altering state
- PASS: fresh process resumes T3 with both parked project branches

The live plan maps PR35 and issue25 without merging the unrelated PR or claiming its future gameplay work is complete. Its state is deliberately local at `.work-dag/dag.json`; read it with `python3 .agents/skills/work-dag/scripts/dag.py show --notes`. No concurrent writers. DAG links record relationships and do not enforce execution dependencies.
