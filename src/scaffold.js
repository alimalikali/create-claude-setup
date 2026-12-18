import { readFileSync, writeFileSync, mkdirSync, chmodSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { TEMPLATE_DIR, PLACEHOLDER, entries, isHook, projectName } from './template.js';

const LOCKFILES = [
  ['pnpm-lock.yaml', 'pnpm'],
  ['yarn.lock', 'yarn'],
  ['bun.lockb', 'bun'],
  ['bun.lock', 'bun'],
  ['package-lock.json', 'npm'],
  ['Cargo.lock', 'cargo'],
  ['uv.lock', 'uv'],
  ['poetry.lock', 'poetry'],
  ['go.sum', 'go'],
  ['Gemfile.lock', 'bundler'],
];

const ALLOW = {
  npm: ['Bash(npm test *)', 'Bash(npm run build *)', 'Bash(npm run lint *)', 'Bash(npm run typecheck *)'],
  pnpm: ['Bash(pnpm test:*)', 'Bash(pnpm run build:*)', 'Bash(pnpm run lint:*)', 'Bash(pnpm run typecheck:*)'],
  yarn: ['Bash(yarn test:*)', 'Bash(yarn build:*)', 'Bash(yarn lint:*)', 'Bash(yarn typecheck:*)'],
  bun: ['Bash(bun test:*)', 'Bash(bun run build:*)', 'Bash(bun run lint:*)', 'Bash(bun run typecheck:*)'],
  cargo: ['Bash(cargo test:*)', 'Bash(cargo check:*)', 'Bash(cargo build:*)'],
  uv: ['Bash(uv run pytest:*)', 'Bash(uv run ruff check:*)', 'Bash(uv run mypy:*)'],
  poetry: ['Bash(poetry run pytest:*)', 'Bash(poetry run ruff check:*)', 'Bash(poetry run mypy:*)'],
  go: ['Bash(go test:*)', 'Bash(go build:*)', 'Bash(go vet:*)'],
  bundler: ['Bash(bundle exec rspec:*)', 'Bash(bundle exec rubocop:*)'],
};

export const packageManager = (cwd) =>
  (LOCKFILES.find(([file]) => existsSync(join(cwd, file))) || [null, 'npm'])[1];

/** Swap the npm allow entries for `manager`'s; everything else stays as written. */
const retuneSettings = (file, manager) => {
  const settings = JSON.parse(readFileSync(file, 'utf8'));
  const allow = settings.permissions?.allow ?? [];
  const i = allow.findIndex((entry) => entry.startsWith('Bash(npm '));
  if (i < 0) return;

  const kept = allow.filter((entry) => !entry.startsWith('Bash(npm '));
  kept.splice(i, 0, ...ALLOW[manager]);
  settings.permissions.allow = kept;
  writeFileSync(file, JSON.stringify(settings, null, 2) + '\n');
};

/**
 * Mirror the template into `cwd`.
 *
 * Existing files are left alone unless `force`. Returns what happened rather
 * than printing it, so the caller decides how to render.
 */
export function scaffold(
  cwd,
  { force = false, dryRun = false, withMcp = false, templateDir = TEMPLATE_DIR } = {}
) {
  const name = projectName(cwd);
  const manager = packageManager(cwd);
  const created = [];
  const skipped = [];

  for (const { src, rel } of entries(templateDir)) {
    if (rel === '.mcp.json' && !withMcp) continue;

    const dest = join(cwd, rel);

    if (existsSync(dest) && !force) {
      skipped.push(rel);
      continue;
    }
    created.push(rel);
    if (dryRun) continue;

    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, readFileSync(src, 'utf8').replaceAll(PLACEHOLDER, name));
    if (isHook(rel)) chmodSync(dest, 0o755);
    if (rel === join('.claude', 'settings.json')) retuneSettings(dest, manager);
  }

  return { created, skipped, name, packageManager: manager };
}
