---
applyTo: "pages/**/*.ts"
---

# Page Object Model (POM) Instructions

## Mandatory Rules for All Page Objects

### 1. Extend `BasePage`
Every Page Object **must** extend the `BasePage` class:
```typescript
export class LoginPage extends BasePage {
  // ...
}
```

### 2. Locators as `readonly` Properties
All locators must be declared as `readonly` properties and initialized in the `constructor(page: Page)`:
```typescript
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }
}
```

### 3. Business-Action Method Names
Methods must represent **business actions**, not low-level interactions:
- ✅ `loginAsAdmin()`
- ✅ `navigateToPIM()`
- ✅ `addEmployee(firstName, lastName)`
- ❌ `clickLoginButton()`
- ❌ `fillUsername()`

### 4. No Assertions in Page Objects
**Never** use `expect()` inside Page Objects. All assertions belong in `tests/*.spec.ts` only.
Page Objects return data/state for tests to assert against.

### 5. Use BasePage Utilities
Leverage inherited methods:
- `navigateTo(path)` — for navigation
- `waitForPageLoad()` — waits for `.oxd-loading-spinner` to detach
- `verifyToastMessage(expectedText)` — for toast notifications