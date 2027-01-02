import { builtinModules } from 'node:module';

import canon from '@tanaab/canon/lint/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

const restrictedBuiltinImports = builtinModules
  // only NODE builtins need the node: prefix. BUN also lists its own modules.
  .filter(
    (name) =>
      !name.startsWith('_') &&
      !name.startsWith('node:') &&
      name !== 'bun' &&
      !name.startsWith('bun:'),
  )
  .map((name) => ({
    name,
    message: `use node:${name} instead of bare builtin imports.`,
  }));

export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/.private/**',
    '**/.scratch/**',
    '**/.tmp/**',
    '**/.worktrees/**',
    '**/temp/**',
    '**/cache/**',
    '**/dist/**',
    '**/_site/**',
    '**/coverage/**',
    '**/.agent-system/repositories/**',
    '**/.agent-system/worktrees/**',
    '**/.vitepress/cache/**',
    '**/.vitepress/dist/**',
  ]),
  ...canon,
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        URL: 'readonly',
      },
    },
    rules: {
      'no-console': 'warn',
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: restrictedBuiltinImports,
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.type='Identifier'][callee.name='require']",
          message: 'use ESM imports instead of require() in module files.',
        },
        {
          selector:
            "AssignmentExpression[left.type='MemberExpression'][left.object.type='Identifier'][left.object.name='module'][left.property.type='Identifier'][left.property.name='exports']",
          message: 'use ESM exports instead of module.exports in module files.',
        },
        {
          selector:
            "AssignmentExpression[left.type='MemberExpression'][left.object.type='Identifier'][left.object.name='exports']",
          message: 'use ESM named exports instead of exports.* assignments in module files.',
        },
      ],
    },
  },
  {
    files: ['**/*.cjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: globals.node,
    },
    rules: {
      'no-console': 'warn',
      'no-debugger': 'error',
    },
  },
  {
    files: ['test/**/*.{js,mjs,cjs}', '**/*.{spec,test}.{js,mjs,cjs}'],
    languageOptions: {
      globals: globals.mocha,
    },
  },
]);
