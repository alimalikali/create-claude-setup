# create-claude-setup

Scaffold a production-grade `.claude/` directory into any repo.

```bash
npm create claude-setup
# or
npx create-claude-setup
```

Do not `npm install` this as a dependency — it is a one-shot scaffolder, meant
to be run, not imported.

No prompts, no dependencies, no network calls. Writes files that don't exist,
skips ones that do. Safe to re-run, safe in a repo that already has a `.claude/`.

```
--force     overwrite existing files
--dry-run   print what would be written, change nothing
--with-mcp  also write .mcp.json (docs + library lookup MCP servers)
```

`settings.json` ships with npm permissions, but the allow list is retuned at
scaffold time to the package manager it finds in your repo (`pnpm`, `yarn`,
`bun`, `npm`, `cargo`, `uv`, `poetry`, `go` or `bundler`, from the lockfile;
npm when there is none). Only the test/build/lint entries change — the git
entries and the deny list are left exactly as shipped.

`.mcp.json` is opt-in: two MCP servers (Claude Code docs and context7) are
only written with `--with-mcp`.

## What you get

```
CLAUDE.md                    project memory, @-imports the rules
.mcp.json                    docs + library lookup, no API keys needed (--with-mcp)
.claude/
  settings.json              permissions + hooks, with $schema
  .gitignore                 keeps settings.local.json out of git
  rules/                     code-style, testing, security, git-workflow
  agents/                    code-reviewer, security-reviewer, explorer, test-writer
  skills/                    learn-codebase + the default workflow skills
  hooks/                     session-start.sh, pre-tool-guard.mjs
```

Skills, not commands: `.claude/commands/` is the legacy format. Shipped by
default: `test`, `commit`, `test-driven-development`, `systematic-debugging`,
`verification-before-completion`, `writing-plans`, `receiving-code-review`,
`learn-codebase`. Each is `SKILL.md` with a `description` that decides when it
fires, so the body costs nothing until used.

## Then run `/learn-codebase`

The scaffold ships placeholders. Left unfilled, `CLAUDE.md` costs context every
session and teaches nothing — so the CLI ends by pointing at the skill that
replaces them.

Open Claude Code in the repo and run `/learn-codebase`. It fans out the shipped
`explorer` agents to scan the repo in their own context windows, then fills in
the `CLAUDE.md` TODOs, checks the `settings.json` allow-list against your real
package manager, and writes at most two rules specific to this codebase.

It verifies before reporting: no TODO left, and the test, build and lint commands
it wrote actually run. It writes only what it confirmed in a file — a `CLAUDE.md`
with three invented commands costs more than an incomplete one.

Manual only (`disable-model-invocation: true`) — it never fires on its own.

**MCP servers:** `claude-code-docs` (http) and `context7` for current library
docs. Picked because neither needs an API key and neither duplicates a built-in
tool. Deliberately small: MCP tool schemas are deferred by default, but every
server still costs a connection and an approval prompt. Claude Code asks
approval on first run for each, so delete what you won't use. For servers that
do need credentials, use `${API_KEY}` expansion rather than committing the
value.

**Hooks:** `session-start.sh` prints your branch, dirty-file count, and last
three commits as plain text (SessionStart stdout becomes context).
`pre-tool-guard.mjs` denies `rm -rf /`, `curl | sh`, `DROP TABLE` and
`chmod 777`; asks before force-push (`--force-with-lease` passes) and
`git reset --hard`. It is registered with `onFailure: "block"` so a crashing
guard fails closed, not open. Edit its `RULES` array. Keep stdout clean in both
hooks — a stray `echo` there is parsed as output.

**Rules:** unscoped rules load every session. Scope a rule to part of the tree
with `paths:` frontmatter (glob list) and it loads only when a matching file is
touched:

```markdown
---
paths:
  - "src/api/**/*.ts"
---
```

Path-scoped rules do not survive compaction. Anything that must never be
forgotten belongs in `CLAUDE.md` or an unscoped rule.

## If you'd rather fill it in by hand

`/learn-codebase` does all of this; the list is here so you know what it touches.

1. Replace every `TODO` in `CLAUDE.md`. Build and test commands first — the
   single-file test command is the one that pays for itself daily. Keep it under
   200 lines; it loads into context every session.
2. Check the `settings.json` allow list against your package manager. Leave the
   deny list alone, it blocks reading `.env` and keys.
3. Commit everything except `settings.local.json`.


MIT.
