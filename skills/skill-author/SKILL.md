---
name: smutlord-skill-author
description: smutlord-based authoring, standardization, and validation of smutlord-local skills. Use when a user wants to scaffold, refine, optimize, or validate a skill owned by this workspace.
license: MIT
metadata:
  type: generic
  org: tanaab
  status: complete
  owner: smutlord
  tags:
    - smutlord
    - meta
    - skills
  openclaw:
    emoji: '🛠️'
    homepage: https://github.com/tanaabased/smutlord/tree/main/skills/skill-author
    requires:
      bins:
        - bun
---

# Skill Author

## Modes

Preview by default. Write or normalize only on request.

## Scope

Own local `smutlord-*` skills only. Delegate shared mechanics to `$tanaab-skill-advisor`.

## Inputs

Use short folder slug, purpose, triggers, role and prompt. Publisher: `tanaab`;
namespace: `smutlord`. Keep existing emoji, icons, colors and prompt on edits.

## Workflow

1. Check current skill catalog for `$tanaab-skill-advisor` before editing. In
   OpenClaw, verify `openclaw skills info tanaab-skill-advisor --agent smutlord --json`
   reports `eligible` and `modelVisible` as true. Invoke advisor in requested mode
   for agent workspace.
2. Use `skills/<slug>/` and public ID `smutlord-<slug>`. Select local skull artwork
   by role from workspace `assets/README.md`. Copy matching SVG and large icon into
   skill assets. Match brand color and include public ID in default prompt.
3. Verify from workspace root before delivery.

## Verification

```sh
bun node_modules/@tanaab/canon/skills/skill-advisor/scripts/validate-skill.js --org tanaab --namespace smutlord --skill-dir skills/skill-author
```

Substitute target path. Check matching request and near miss.

## Failure handling

Stop on missing advisor, invalid namespace, missing artwork or failed validation.
For missing advisor, report discovery result. If linked Canon build lacks
`skills/skill-advisor/SKILL.md`, ask operator to update and rebuild Canon in
`~/tanaab/canon`, then recheck discovery. Never change shared checkout yourself.

## Output

Report changed paths, public ID, validation and remaining gaps.

## Related skills

`$tanaab-skill-advisor` owns templates and validation.
