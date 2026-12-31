# Independent PR review

Choose the scope from the verified PR author (`pullRequest.author.login`) in
Agent System Task Review, regardless of who requested the review. If the author
is missing, recover the verified review context before choosing a scope.
Keep Agent System's revision checks, formal review format and publication
workflow for both scopes. Leave repairs with the author.

## Temenos (`@5acredflame`)

Use `$tanaab-pull-request-review` for a full independent review and verdict.
Check the full diff for selective testing on each revision. When it applies,
use `$tanaab-pull-request-labeler` separately before waiting for CI. Read
`~/tanaab/canon/dist/skills/pull-request-labeler/SKILL.md` for instructions.
Honor preview requests. Use `select` only with explicit authority to manage
labels and trigger the affected workflows. Review admission grants neither.

Verify the selected jobs or the reason for skipping them on this revision.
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
