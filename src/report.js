export const HELP = `create-claude-setup — scaffold a production-grade .claude/ directory

  npm create claude-setup        scaffold into the current directory
  npx create-claude-setup

Options
  --force     overwrite files that already exist
  --dry-run   print what would be written, change nothing
  --with-mcp  also write .mcp.json (docs + library lookup MCP servers)
  --help      show this message
`;

/**
 * The scaffold ships placeholders. Left unfilled they cost context every
 * session and teach nothing, so the run ends by naming the command that
 * replaces them.
 */
export const NEXT_STEPS = `  Next: open Claude Code here and run

      /learn-codebase

  It scans this repo and fills CLAUDE.md, checks settings.json against your
  package manager, and writes rules specific to this codebase.
`;

/** Render a scaffold() result. Returns the string; printing is the caller's job. */
export function formatResult({ created, skipped, name }, { dryRun = false } = {}) {
  const verb = dryRun ? 'would create' : 'created';
  const width = Math.max(verb.length, 'skipped'.length);

  const lines = ['', `  ${name}`, ''];
  for (const f of created) lines.push(`  ${verb.padEnd(width)}  ${f}`);
  for (const f of skipped) lines.push(`  ${'skipped'.padEnd(width)}  ${f}`);

  const tail =
    skipped.length && !dryRun ? ' — re-run with --force to overwrite' : '';
  lines.push(
    '',
    `  ${created.length} ${dryRun ? 'to write' : 'written'}, ${skipped.length} skipped${tail}`,
    ''
  );

  if (!dryRun && created.length) lines.push(NEXT_STEPS);

  return lines.join('\n');
}
