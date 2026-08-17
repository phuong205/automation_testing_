import {test,expect} from "@playwright/test";
test('Test login',async ({page})=>{
await page.goto('https://the-internet.herokuapp.com/login');
await page.fill('#username','phuong');
await page.fill('#password','123');
await page.check('button[type="submit"]');
});