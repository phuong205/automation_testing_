
// import { test, expect } from '@playwright/test';
// test.describe('test chuc nang', () => {
//   test('chuc nang dang nhap', async ({ page }) => {
//     await page.goto('https://www.saucedemo.com/');
//     await page.getByPlaceholder('Username').fill('standard_user');
//     await page.getByPlaceholder('Password').fill('secret_sauce');
//     await page.getByRole('button', { name: 'Login' }).click();
//     await expect(page.getByText('Products')).toBeVisible();
//   });
// });
import {test,expect} from '@playwright/test';
test.describe('them gio hang',()=>{
    test ('them gio hang thanh cong',async({page})=>{
        await page.goto ('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await page.getByRole('button',{name:'Add to cart'}).first().click();
         await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    })
})
