# Project: problem2business-studio

> This file is auto-loaded by Claude Code at session start. Keep it high-signal.

## What This Is
A tool that takes messy pain points / annoyances and turns them into structured business hypotheses, with scoring + next validation steps.

## Tech Stack
- Language: TypeScript
- Framework: Next.js
- Test runner: Vitest
- Package manager: pnpm

## Key Commands
```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Type check (if applicable)
pnpm exec tsc --noEmit

# Lint
pnpm lint

# Dev server
pnpm dev

# Build
pnpm build
```

## Project Structure
```
  (run setup after creating initial project structure)
```

## Architecture Overview
<!-- TODO: Add architecture notes after initial development -->

## Critical Invariants
> Things that must NEVER break

- Tests must pass before merge
- No secrets in code (use environment variables)

## Conventions
- Branch naming: `issue-<id>-<short-slug>`
- Commit messages: conventional commits (feat:, fix:, docs:, etc.)
- PRs must reference an issue
- All PRs require QA review before merge

## Workflow Rules
1. **Work from GitHub issues** - no issue = no work
2. **PM creates issues** with acceptance criteria
3. **Dev implements** and hands off with summary
4. **QA verifies** and approves merge/close
5. **Never close issues** unless you are QA or PM

## Files to Never Touch
- `.env*` files (secrets)

## Common Gotchas
<!-- TODO: Add project-specific gotchas as you discover them -->

---
*Last updated: 2025-12-18*
