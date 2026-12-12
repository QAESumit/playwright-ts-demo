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

## Anti-Hallucination Rules (Mandatory)

1. **NEVER guess selectors.** Always inspect the live DOM via **Playwright MCP** first.
2. **Locator priority** (highest → lowest):
   - `getByRole()`
   - `getByLabel()` / `getByPlaceholder()`
   - `getByText()`
   - Resilient CSS (data-testid, stable classes)
3. **No `page.waitForTimeout()`** — use proper waiting strategies.
4. **Wait for `.oxd-loading-spinner` to detach** before interacting with elements after navigation/actions.
5. All assertions (`expect()`) belong in `tests/*.spec.ts`, **not** in Page Objects.