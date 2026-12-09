#!/usr/bin/env node
/**
 * Generate the npm lockfile from the repository's actual workspace manifests.
 * Run from the repository root with: npm run lockfile:generate
 */
const { spawnSync } = require('node:child_process');

const result = spawnSync(
  'npm',
  ['install', '--package-lock-only', '--ignore-scripts', '--no-audit', '--no-fund'],
  { stdio: 'inherit', shell: process.platform === 'win32' }
);

if (result.error) {
  console.error('Failed to start npm:', result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
