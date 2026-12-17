import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('breadcrumb：链接导航与无地址项保护', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-breadcrumb');
  await expect(scope).toBeVisible();
  await scope.scrollIntoViewIfNeeded();
  await expect(scope.locator('#coverage-breadcrumb-log')).toHaveText('导航=｜失效=0');
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-breadcrumb',
    kind: 'focus',
  });

  const normal = scope.locator('#coverage-breadcrumb-normal');
  const normalLink = normal.getByRole('link', { name: '首页', exact: true });
  await expect(normalLink).toBeVisible();
  await normalLink.click();
  await expect(scope.locator('#coverage-breadcrumb-log')).toHaveText('导航=首页｜失效=0');
  await expect(page).toHaveURL(/#home$/);
  await captureStep(page, testInfo, '02-navigate', {
    selector: '#coverage-breadcrumb-log',
    kind: 'after',
  });

  const stale = scope.locator('#coverage-breadcrumb-stale');
  const staleLink = stale.getByRole('link', { name: '失效链接', exact: true });
  await expect(staleLink).toBeVisible();
  await staleLink.click();
  await expect(scope.locator('#coverage-breadcrumb-log')).toHaveText('导航=首页｜失效=0');
  await expect(page).toHaveURL(/#home$/);
  await captureStep(page, testInfo, '03-stale', {
    selector: '#coverage-breadcrumb-stale',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});
