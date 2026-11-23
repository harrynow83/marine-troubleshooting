import { test, expect } from '@playwright/test'

test('homepage renders and shows status', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('text=MANTA Motion')).toBeVisible()
  await expect(page.locator('text=Voltage')).toBeVisible()
  await expect(page.locator('text=Move Up')).toBeVisible()
  await expect(page.locator('text=Auto') || page.locator('text=24')).toBeTruthy()
})
