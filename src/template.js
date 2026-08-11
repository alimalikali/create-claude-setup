import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, basename, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const TEMPLATE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'template');

export const PLACEHOLDER = '{{PROJECT_NAME}}';

const HOOKS_PREFIX = join('.claude', 'hooks') + sep;

export const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
  );

/**
 * `_foo` -> `.foo`, per path segment.
 *
 * npm strips a real `.gitignore` from published tarballs, so the template stores
 * it as `_gitignore` and it gets its dot back here. Drop this and the scaffold
 * ships without `.claude/.gitignore`.
 */
export const unhide = (rel) =>
  rel
    .split(sep)
    .map((part) => (part.startsWith('_') ? '.' + part.slice(1) : part))
    .join(sep);

export const isHook = (rel) => rel.startsWith(HOOKS_PREFIX);

export const projectName = (cwd) => {
  try {
    return JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8')).name || basename(cwd);
  } catch {
    return basename(cwd);
  }
};

/** Every template file as `{ src, rel }`, where `rel` is its final path. */
export const entries = (templateDir = TEMPLATE_DIR) =>
  walk(templateDir).map((src) => ({ src, rel: unhide(relative(templateDir, src)) }));
