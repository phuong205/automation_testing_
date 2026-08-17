// import { test, expect } from '@playwright/test';

// test.describe('chức năng đăng nhập', () => {
//   test('login thành công', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');

//     await page.locator('[data-test="username"]').fill('standard_user');
//     await page.locator('[data-test="password"]').fill('secret_sauce');
//     await page.locator('[data-test="login-button"]').click();

//     await expect(page.locator('.title')).toHaveText('Products');

//     await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
//     await expect(page).toHaveTitle('Swag Labs');
//   });
// });
import{test,expect} from "@playwright/test";
test.describe ('Test chuc nang tim kiem',()=>{
    test('search thanh cong',async({page})=>{
await page.goto('https://www.google.com');

await page.locator('textarea[name="q"]').fill('Playwright tutorial');
await page.keyboard.press('Enter');

    })
})
