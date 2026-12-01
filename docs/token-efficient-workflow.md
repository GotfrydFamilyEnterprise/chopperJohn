# Token-efficient implementation and validation

Use this workflow to reduce repeated model context, analysis and reporting while preserving meaningful validation. Mandatory repository rules still apply; never claim an omitted check passed.

## Delivery loop

Use a new branch and a separate PR for every new issue. Split broad investigations into small child stories with one observable outcome and a clear stopping point. Keep tactical changes, tuning, UI and test infrastructure separate when they can ship independently. Aim for a few focused files; explain scope expansion before bundling unrelated work. Store large raw matrices, traces and screenshots as CI/downloadable artifacts when possible; commit concise reproducible findings and required evidence. Never carry a new story into an already merged branch.

Linked GitHub issue → scoped acceptance criteria → implementation → targeted validation → focused independent review → final CI → verified deployment.

Keep already authorized work moving. Issue creation and validation planning are not additional permission gates. Preserve explicit user acceptance before merging.

## Choose checks by the change

| Change | Appropriate default checks |
| --- | --- |
| Documentation, backlog or project configuration | Check links, structure, schemas and actual GitHub state as applicable. Do not run gameplay tests for documentation-only changes. |
| UI or input | Run affected browser tests. Inspect portrait/landscape screenshots when mobile layout changes, plus relevant input and visibility gates. |
| Gameplay, AI, movement or damage | Run deterministic tests for changed behavior, meaningful edge cases and affected cross-feature invariants. Exercise representative behavior in a real browser. |
| Balance tuning | Start with small controlled comparisons. Stabilize mechanics and cheap geometry/lifecycle checks before a broader final matrix. Match resources and report sample limits, costs and unfinished outcomes. |
| Release | Use a full CI pass on the final implementation, then verify deployment and the live version. Avoid duplicating the full suite locally when CI supplies the required coverage. |

Run the smallest set that meaningfully covers the change and known risks. Expand when failures, new behavior or unresolved concerns justify it. After checks pass, do not repeat them without a reason. A test-only correction usually needs the affected tests rerun; gameplay changes may require broader regression coverage.

Keep useful automated edge coverage even when it is exhaustive. Test execution mainly costs time; repeatedly loading its detailed output costs tokens. Regenerate outcome evidence after changes that affect simulation behavior; do not reuse stale results to save cost.

## Read and report selectively

- Read required repository instructions and specifications when first needed. Reuse unchanged content within the task instead of repeatedly loading the full history. On resume, refresh current state and changed instructions.
- Use targeted searches and diffs. Read surrounding code only as needed to understand behavior and dependencies.
- Keep passing output quiet: report counts and evidence paths. Inspect detailed logs for failures or anomalies.
- Store raw traces, JSON matrices, screenshots and logs as artifacts. Aggregate results with scripts; inspect relevant rows rather than dumping entire datasets into context.
- Inspect screenshots for changed views and visual criteria. Avoid repeatedly opening unrelated historical captures.
- Keep issue, PR and implementation-status updates short and current. Describe final behavior, evidence and limits rather than retelling every step. Preserve historical evidence separately.
- Give concise progress updates and handoffs: what changed, validation result, useful links and material limitations.

## Independent review

Use one focused fresh-context reviewer near completion of a stabilized feature, as required by repository instructions. Supply relevant requirement IDs, scope, diff/base, invariants, test summaries, evidence paths and known questions. Avoid handing over the entire conversation.

The reviewer must independently challenge claims and inspect the required evidence. After findings are fixed, focus re-review on those fixes and affected risks. Additional reviewers or broad repeat reviews need a concrete reason.

## Completion discipline

Distinguish implemented, tested, reviewed, preview-published and accepted production work. Mark unavailable or unperformed checks UNVERIFIED. Do not equate a commit, syntax check, screenshot or successful test command with a verified release.

Token savings come from less repeated reading, narrower justified review and compact outputs—not from weakening acceptance criteria, hiding failures or skipping deployment verification.

## Recovery and continuity

AGENTS.md's permanent context-hygiene rules define the per-item update loop and two-failed-attempt stop rule. Start fresh sessions at `docs/project/recovery-checkpoint.md`; use the linked node and prerequisites rather than reloading every report. Update that entry point before changing tasks. Preserve superseded evidence as history, with current verification classifications in the linked work-tree records.
