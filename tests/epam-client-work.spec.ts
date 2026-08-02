import { test, expect } from '@playwright/test';

test('EPAM client work link is visible from Services page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const acceptAll = page.getByRole('button', { name: /Accept All/i });
  if (await acceptAll.isVisible().catch(() => false)) {
    await acceptAll.click();
  }

  await page.getByRole('link', { name: /^Services$/i }).click();
  await expect(page).toHaveURL(/\/services$/);

  const exploreClientWork = page.getByRole('link', { name: /Explore Our Client Work/i });
  await expect(exploreClientWork).toBeVisible();
  await exploreClientWork.click();

  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(page.getByText(/Client Work/i)).toBeVisible();
});
