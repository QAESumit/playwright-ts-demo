import { test as base, expect } from '@playwright/test';

interface FrameworkFixtures {
  // Add custom fixtures here as needed
}

export const test = base.extend<FrameworkFixtures>({});

export { expect } from '@playwright/test';