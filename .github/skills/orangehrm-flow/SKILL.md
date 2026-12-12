---
name: orangehrm-flow
description: 5-step workflow for developing OrangeHRM tests using Playwright MCP for live DOM inspection, POM pattern, and custom fixtures.
---

# OrangeHRM Test Development Workflow

This skill defines the mandatory 5-step workflow for creating and maintaining tests for the OrangeHRM Open Source Demo application.

## Workflow Steps

### Step 1: Open Live OrangeHRM & Take Accessibility Snapshot
- Use Playwright MCP to navigate to `https://opensource-demo.orangehrmlive.com`
- Take an accessibility snapshot of the current page
- Save the snapshot for reference during development

### Step 2: Verify Custom Vue Controls
Before writing any code, inspect and verify OrangeHRM's custom Vue components:
- `.oxd-select-text` — custom dropdown/select components
- Date pickers — custom calendar components
- `.oxd-loading-spinner` — loading indicator (must wait for detach)
- `.oxd-toast` — toast notifications
- Any other custom `.oxd-*` components

### Step 3: Update/Create Page Object in `pages/`
- Create or update the relevant Page Object in `pages/`
- **Must extend `BasePage`**
- All locators as `readonly` properties initialized in `constructor(page: Page)`
- Use locator priority: `getByRole` > `getByLabel`/`getByPlaceholder` > `getByText` > resilient CSS
- Business-action method names (e.g., `loginAsAdmin()`, `addEmployee()`)
- **No `expect()` assertions** in Page Objects

### Step 4: Write Clean Spec in `tests/` Using `fixtures/testFixtures.ts`
- Import `test` and `expect` from `fixtures/testFixtures.ts`
- Write test blocks using only fixtures and `expect()` assertions
- **Zero `page.locator()` or `page.goto()` calls** in test files
- Use Page Object methods for all interactions

### Step 5: Run Tests to Verify
```bash
npx playwright test
```
- Verify tests pass
- Check HTML report for failures
- Update Page Objects/specs as needed based on results

## Usage
Invoke this skill when starting new OrangeHRM test development or when existing tests need updates due to UI changes.