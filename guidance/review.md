# Minimal-fix PR review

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
