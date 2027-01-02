import assert from 'node:assert/strict';
import { setupPatch, configPatchSatisfied, sqliteVectorExtensionPath } from './openclaw-config.js';

for (const [arch, pkg] of [
  ['arm64', 'darwin-arm64'],
  ['x64', 'darwin-x64'],
]) {
  const vectorExtensionPath = sqliteVectorExtensionPath('/fixture', 'darwin', arch);
  const options = { home: '/fixture', canonPath: '/fixture/canon', vectorExtensionPath };
  describe('memory setup on ' + arch, () => {
    it('should prepare fresh shared and private recall without requiring another agent', () => {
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
    it('should repair only disabled prerequisites without touching other agents or plugin options', () => {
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
    it('should detect disabled recall mode and converge without overriding active modes', () => {
      const current = setupPatch({}, options);
      const config = current.plugins.entries['active-memory'].config;
      config.mode = 'off';
      config.timeoutMs = 2500;
      const repair = setupPatch(current, options);
      assert.equal(configPatchSatisfied(current, repair), false);
      assert.deepEqual(repair.plugins.entries['active-memory'], { config: { mode: 'escalate' } });
      Object.assign(config, repair.plugins.entries['active-memory'].config);
      assert.equal(configPatchSatisfied(current, setupPatch(current, options)), true);
      config.mode = 'always';
      assert.equal(setupPatch(current, options).plugins, undefined);
      Object.assign(config, { enabled: false, mode: 'off' });
      assert.deepEqual(setupPatch(current, options).plugins.entries['active-memory'].config, {
        enabled: true,
        mode: 'escalate',
      });
    });
  });
}
