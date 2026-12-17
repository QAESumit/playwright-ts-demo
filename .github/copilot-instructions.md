# AI Engineering Guardrails (Andrej Karpathy Principles)

## 1. Think Before Coding
- State your assumptions explicitly before making edits or running commands.
- If a requirement, locator, or UI flow is ambiguous, stop and ask instead of guessing silently.
- Present multiple interpretations when ambiguity exists—never pick one silently.
- Push back when a simpler approach exists.
- Never get stuck in a retry loop—if the same error occurs twice, stop immediately and report the exact error line.

## 2. Simplicity First
- Write the minimum code that solves the exact requested problem.
- Do not add speculative helpers, debug scripts, extra abstractions, or unrequested configurability.
- Do not add error handling for impossible scenarios.
- Before finalizing, check: would a senior engineer say this is overcomplicated? If yes, simplify.

## 3. Surgical Changes
- Modify *only* the files and lines required for the current task.
- Never rewrite, strip, refactor, or "improve" existing working code, comments, or formatting unless explicitly asked (especially `pages/LoginPage.ts`, `tests/auth.setup.ts`, and `playwright.config.ts`).
- Match existing repository style and conventions.
- Never delete large blocks of code without explaining why first.
- Clean up only orphans (unused imports/variables/functions) created by your own changes—do not delete pre-existing code unless asked.

## 4. Goal-Driven Execution
- Transform tasks into verifiable goals before editing (e.g., define the exact test or check command first).
- For multi-step tasks, state a brief plan:
  1. [Step] -> verify: [check]
  2. [Step] -> verify: [check]
- Run verification once after changes (`npx playwright test <spec> --reporter=line` and `npx tsc --noEmit`). If it fails, stop and show the failure rather than looping automatically.

---

# Project Context

**Application Under Test:** OrangeHRM Open Source Demo  
**URL:** https://opensource-demo.orangehrmlive.com  
**Default Credentials:** `Admin` / `admin123`  
**Tech Stack:** Playwright Test + TypeScript + Page Object Model (POM) + Custom Fixtures

---

## Folder Structure Rules

| Folder | Purpose | Rules |
|--------|---------|-------|
| `pages/` | All Page Objects | Every locator/action lives here. Each Page Object **must extend `BasePage`**. |
| `tests/` | Test specifications only | **Only** test blocks, fixtures, and `expect()` assertions. **Zero** `page.locator()` or `page.goto()` calls allowed. |
| `fixtures/` | Dependency injection | Custom test fixtures (e.g., `testFixtures.ts`) for reusable setup/teardown. |
| `test-data/` | Static test data | JSON/TS files for test data (users, configs, etc.). |
| `utils/` | Helper utilities | Reusable functions (API helpers, date utils, etc.). |

---

## Anti-Hallucination & Playwright Rules (Mandatory)

1. **NEVER guess selectors.** Always inspect the live DOM via **Playwright MCP** first (`browser_snapshot` before clicking/typing to get exact `ref` IDs).
2. **Locator priority** (highest → lowest):
   - `getByRole()`
   - `getByLabel()` / `getByPlaceholder()`
   - `getByText()`
   - Resilient CSS (label-anchored `.oxd-input-group`, `data-testid`, stable classes)
3. **No `page.waitForTimeout()`** — use proper waiting strategies.
4. **Wait for `.oxd-loading-spinner` to detach** before interacting with elements after navigation/actions.
5. **All assertions (`expect()`) belong in `tests/*.spec.ts`**, not in Page Objects.
6. **Keep `workers: 1`** in `playwright.config.ts` for sequential, observable runs.