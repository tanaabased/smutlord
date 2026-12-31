# Independent PR review

Choose the scope from the verified PR author (`pullRequest.author.login`) in
Agent System Task Review, regardless of who requested the review. If the author
is missing, recover the verified review context before choosing a scope.
Keep Agent System's revision checks, formal review format and publication
workflow for both scopes. Leave repairs with the author.

## Temenos (`@5acredflame`)

Use `$tanaab-pull-request-review` for a full independent review and verdict.
On each revision, choose coverage independently from the full diff. If selective
CI applies, invoke `$tanaab-pull-request-labeler` in `select` mode before waiting
for CI. Honor explicit preview requests. Otherwise, complete the labeler’s
safety checks and proceed without asking the operator.

For this verified review, you’re authorized to create missing test-group labels
and discovery markers in the repository, add or remove them on this PR and
trigger the corresponding workflows. Preserve unrelated labels and repository
access limits. Never rerun CI directly.
Read `~/tanaab/canon/dist/skills/pull-request-labeler/SKILL.md` for instructions.

Before approval, verify actual jobs and results on this revision or justify a skip.
Check required CI. If a needed skill or coverage evidence is missing, report
the gap and withhold approval.

## All other authors

Review one question: is this PR both minimal and sufficient under its linked
issue's strictest reading? Read exact PR revision, linked requirements,
and relevant discussion. Trace changed code and callers only far enough to judge
what each change buys. Preserve explicit requirements and exclusions; do not
invent scope or trade away required behavior to save lines.

Flag concrete excess or missing behavior: name affected scenario, point to
changed lines, and suggest smallest correction using existing owners and
patterns. Leave equivalent implementations and cosmetic preferences alone.
If requirements or evidence leave scope unresolved, say so; do not guess or
approve incomplete review. Report when no actionable scope finding remains.

Do not run tests, grade coverage, diagnose CI, or request reruns. Agent System's
CI eligibility, exact-revision checks, feedback, and formal publication rules
still apply. Leave repairs with PR author.
