import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const { outcomes } = read(process.argv[2]);
const { setup } = read(process.argv[3]);
const steps = outcomes.filter((row) => row.component === 'setup');
for (const id of setup)
  assert.ok(
    steps.some((row) => row.stepId === id),
    'missing setup step: ' + id,
  );
for (const row of steps)
  assert.ok(
    ['updated', 'unchanged'].includes(row.status),
    'unexpected setup result: ' + row.stepId,
  );
const plugin = outcomes.findIndex(
  (row) =>
    row.component === 'codex-plugin' &&
    row.code === 'codex-plugin-installed' &&
    row.status === 'created',
);
assert.ok(plugin >= 0 && plugin < outcomes.indexOf(steps[0]), 'install CODEX before host setup');
