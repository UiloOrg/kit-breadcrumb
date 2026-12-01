import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('breadcrumb：路径、图标与自定义分隔符', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const breadcrumbs = page.locator('.u-breadcrumb');
  await expect(breadcrumbs).toHaveCount(2);
  await expect(breadcrumbs.nth(0).getByRole('link')).toHaveCount(2);
  await expect(breadcrumbs.nth(0).locator('[aria-current="page"]')).toHaveText('详情');
  await expect(breadcrumbs.nth(1).locator('.crumb-icon')).toHaveCount(1);
  const separators = breadcrumbs.nth(1).locator('.u-breadcrumb__separator');
  await expect(separators.nth(0)).toHaveText('›');
  await expect(separators.nth(1)).toHaveText('/');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
