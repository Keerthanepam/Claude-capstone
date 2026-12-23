import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('AC-1 shows amenity and property type options', async ({ page }) => {
  await expect(page.getByRole('group', { name: 'Amenities' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Free Wi-Fi' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Breakfast Included' })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Property Type' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Hotel' })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Villa' })).toBeVisible();
});

test('AC-2 and AC-3 update results for multiple selections', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Free Wi-Fi' }).check();
  await page.getByRole('checkbox', { name: 'Hotel' }).check();
  await expect(page.getByRole('heading', { name: 'Harbor Hotel' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'City Center Hotel' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Seaside Villa' })).toHaveCount(0);
});

test('AC-2 selecting both property types returns all matching property types', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Hotel' }).check();
  await page.getByRole('checkbox', { name: 'Villa' }).check();
  await expect(page.locator('.accommodation-card')).toHaveCount(4);
  await page.getByRole('checkbox', { name: 'Hotel' }).uncheck();
  await expect(page.locator('.accommodation-card')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Seaside Villa' })).toBeVisible();
});

test('AC-4 combines amenity AND, property OR, and cross-group AND', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Breakfast Included' }).check();
  await page.getByRole('checkbox', { name: 'Villa' }).check();
  await expect(page.getByRole('heading', { name: 'Seaside Villa' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Harbor Hotel' })).toHaveCount(0);
});

test('AC-5 and AC-6 reset restores all results', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Hotel' }).check();
  await expect(page.locator('.accommodation-card')).toHaveCount(3);
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.locator('.accommodation-card')).toHaveCount(4);
  await expect(page.getByRole('checkbox', { name: 'Hotel' })).not.toBeChecked();
});

test('AC-7 shows an empty state', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Free Wi-Fi' }).check();
  await page.getByRole('checkbox', { name: 'Breakfast Included' }).check();
  await page.getByRole('checkbox', { name: 'Villa' }).check();
  await expect(page.getByText('No accommodations match your selected filters.')).toBeVisible();
});
