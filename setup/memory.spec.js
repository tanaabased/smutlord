import assert from 'node:assert/strict';
import { setupPatch, configPatchSatisfied, sqliteVectorExtensionPath } from './openclaw-config.js';

for (const [arch, pkg] of [
  ['arm64', 'darwin-arm64'],
  ['x64', 'darwin-x64'],
]) {
  const vectorExtensionPath = sqliteVectorExtensionPath('/fixture', 'darwin', arch);
  const options = { home: '/fixture', canonPath: '/fixture/canon', vectorExtensionPath };
  describe('memory setup on ' + arch, () => {
    it('prepares fresh shared and private recall without requiring another agent', () => {
      const patch = setupPatch({}, options);
      assert.equal(vectorExtensionPath, '/fixture/sqlite-vec-' + pkg + '/vec0.dylib');
      assert.deepEqual(patch.memory.search, { enabled: true, rememberAcrossConversations: true });
      assert.deepEqual(patch.plugins.entries['active-memory'], {
        enabled: true,
        config: { enabled: true },
      });
      const search = patch.agents.entries.smutlord.memory.search;
      assert.equal(
        search.enabled && search.rememberAcrossConversations && search.experimental.sessionMemory,
        true,
      );
      assert.deepEqual(search.sources, ['memory', 'sessions']);
      assert.equal(configPatchSatisfied(patch, setupPatch(patch, options)), true);
    });
    it('repairs only disabled prerequisites without touching other agents or plugin options', () => {
      const current = {
        memory: { search: { enabled: true, rememberAcrossConversations: false } },
        agents: { entries: { other: { memory: { search: { enabled: false } } } } },
        plugins: {
          entries: {
            'active-memory': { enabled: false, config: { enabled: true, timeoutMs: 2500 } },
          },
        },
      };
      const before = structuredClone(current);
      const patch = setupPatch(current, options);
      assert.deepEqual(patch.memory, { search: { rememberAcrossConversations: true } });
      assert.deepEqual(patch.plugins, { entries: { 'active-memory': { enabled: true } } });
      assert.deepEqual(Object.keys(patch.agents.entries), ['smutlord']);
      assert.deepEqual(current, before);
    });
  });
}
