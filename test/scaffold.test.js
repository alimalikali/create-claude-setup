import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { scaffold } from '../src/scaffold.js';

const dir = () => mkdtempSync(join(tmpdir(), 'ccs-'));

const settings = (cwd) => JSON.parse(readFileSync(join(cwd, '.claude', 'settings.json'), 'utf8'));

test('pnpm lockfile retunes the allow list to pnpm', () => {
  const cwd = dir();
  writeFileSync(join(cwd, 'pnpm-lock.yaml'), '');
  scaffold(cwd);

  const { permissions } = settings(cwd);
  assert.ok(permissions.allow.some((e) => e.startsWith('Bash(pnpm ')));
  assert.ok(!permissions.allow.some((e) => e.startsWith('Bash(npm ')));
  assert.ok(permissions.allow.includes('Bash(git status:*)'));
  assert.ok(permissions.deny.includes('Read(./.env)'));
  assert.ok(permissions.deny.includes('Bash(git push --force:*)'));

  rmSync(cwd, { recursive: true, force: true });
});

test('no lockfile keeps the npm entries', () => {
  const cwd = dir();
  scaffold(cwd);

  const { permissions } = settings(cwd);
  assert.ok(permissions.allow.includes('Bash(npm test *)'));
  assert.ok(!permissions.allow.some((e) => e.startsWith('Bash(pnpm ')));

  rmSync(cwd, { recursive: true, force: true });
});

test('.mcp.json is opt-in', () => {
  const off = dir();
  scaffold(off);
  assert.equal(existsSync(join(off, '.mcp.json')), false);

  const on = dir();
  scaffold(on, { withMcp: true });
  assert.equal(existsSync(join(on, '.mcp.json')), true);

  rmSync(off, { recursive: true, force: true });
  rmSync(on, { recursive: true, force: true });
});

test('re-run without force skips everything', () => {
  const cwd = dir();
  const first = scaffold(cwd);
  const second = scaffold(cwd);

  assert.equal(second.created.length, 0);
  assert.deepEqual(second.skipped, first.created);

  rmSync(cwd, { recursive: true, force: true });
});

test('dry run writes nothing', () => {
  const cwd = dir();
  const result = scaffold(cwd, { dryRun: true });

  assert.ok(result.created.length > 0);
  assert.equal(existsSync(join(cwd, '.claude')), false);
  assert.equal(existsSync(join(cwd, 'CLAUDE.md')), false);

  rmSync(cwd, { recursive: true, force: true });
});
