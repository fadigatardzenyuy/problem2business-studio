
# Project: problem2business-studio

> This file is auto-loaded by Claude Code at session start. Keep it high-signal.

## What This Is
A tool that takes messy pain points / annoyances and turns them into structured business hypotheses, with scoring + next validation steps.

## Tech Stack
- Language: TypeScript
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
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
src/
├── app/           # Next.js App Router pages
├── components/    # React components
├── lib/           # Utilities, hooks, database
├── types/         # TypeScript type definitions
tests/             # Unit and Integration tests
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
*Last updated: 2026-01-04*


### Final Verification (Definition of Done)

Now that the documentation is updated, run these two commands to confirm the "Definition of Done" for Issue #2:

1.  **Verify Tests Pass:**
    ```bash
    pnpm test
    ```
    *(Expect: Green checkmarks)*

2.  **Verify Dev Server Starts:**
    ```bash
    pnpm dev
    ```
    *(Expect: Ready on http://localhost:3000)*

If both work, you have successfully set up the Next.js 14 foundation with TypeScript, Tailwind, and Vitest!