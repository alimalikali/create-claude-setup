#!/usr/bin/env node
import { scaffold } from '../src/scaffold.js';
import { HELP, formatResult } from '../src/report.js';

const argv = process.argv.slice(2);

if (argv.includes('--help') || argv.includes('-h')) {
  process.stdout.write(HELP);
  process.exit(0);
}

const dryRun = argv.includes('--dry-run');
const result = scaffold(process.cwd(), {
  force: argv.includes('--force'),
  dryRun,
  withMcp: argv.includes('--with-mcp'),
});

process.stdout.write(formatResult(result, { dryRun }));
