const { test, expect } = require('@playwright/test');
test.describe('Article Tests', () => {
  const articleTitle = 'Test Article ' + Date.now();
  const updatedTitle = 'Updated Title ' + Date.now();
  test.beforeEach(async ({ page }) => {
    await page.goto('https://conduit.bondaracademy.com/login');
    await page.getByPlaceholder('Email').fill('automation.test@example.com');
    await page.getByPlaceholder('Password').fill('Playwright123');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('link', { name: 'New Article' })).toBeVisible();
  });
  
  test('Test1: Tao bai viet moi', async ({ page }) => {
    await page.getByRole('link', { name: 'New Article' }).click();
    await page.getByPlaceholder('Article Title').fill(articleTitle);
    await page.getByPlaceholder("What's this article about?").fill('No');
    await page.getByPlaceholder('Write your article (in markdown)').fill('yes');
    await page.getByPlaceholder('Enter tags').fill('test');
    await page.getByRole('button', { name: 'Publish Article' }).click();
    await expect(page.locator('h1')).toHaveText(articleTitle);
  });

  test('Logout', async ({ page }) => {
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('button', { name: 'Or click here to logout' }).click();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  });
});