import { readFileSync, writeFileSync, mkdirSync, chmodSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { TEMPLATE_DIR, PLACEHOLDER, entries, isHook, projectName } from './template.js';

/**
 * Mirror the template into `cwd`.
 *
 * Existing files are left alone unless `force`. Returns what happened rather
 * than printing it, so the caller decides how to render.
 */
export function scaffold(cwd, { force = false, dryRun = false, templateDir = TEMPLATE_DIR } = {}) {
  const name = projectName(cwd);
  const created = [];
  const skipped = [];

  for (const { src, rel } of entries(templateDir)) {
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
  }

  return { created, skipped, name };
}
