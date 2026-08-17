const { test, expect } = require('@playwright/test');

test.describe('Chức năng Đăng Nhập', () => {

  test('Đăng nhập thành công với user chuẩn', async ({ page }) => {

    await page.goto('https://saucedemo.com');

    await expect(page).toHaveTitle('Swag Labs');
  });

});
