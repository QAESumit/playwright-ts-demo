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

# Playwright TypeScript & OrangeHRM Rules

- **Execution Config:** Keep `workers: 1` in `playwright.config.ts` for sequential, observable runs. Do not remove or override it.
- **Architecture:** Follow Page Object Model (POM) inside `pages/`, custom fixtures in `fixtures/testFixtures.ts`, and reusable `storageState` auth via `tests/auth.setup.ts`.
- **Playwright MCP Protocol:**
  - Call `browser_snapshot` before any `browser_click`, `browser_type`, or `browser_select_option` call to obtain exact accessibility `ref` IDs. Never pass raw CSS or XPath strings to MCP interaction tools.
  - Re-run `browser_snapshot` after navigation, opening modals, or expanding custom Vue dropdowns (`.oxd-select-text`).
- **OrangeHRM Locator Strategy:**
  - Prefer role-based locators (`getByRole`, `getByLabel`) and label-anchored `.oxd-input-group` locators (e.g., `page.locator('.oxd-input-group', { hasText: 'Employee Id' }).locator('input')`).
  - Avoid brittle class chains like `.oxd-input.oxd-input--active` or positional indexes.
  - Use `selectVueDropdown(labelText, optionText)` for custom Vue `.oxd-select-text` dropdowns.