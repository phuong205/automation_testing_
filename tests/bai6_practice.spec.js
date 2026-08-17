
// import {test,expect} from '@playwright/test';
// test ('Bai thuc hanh Componets',async({browser})=>{
//     const context= await browser.newContext();
//     const page= await context.newContext();
//     await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
//     await page. locator("input[value='radio2']").check();
//     await expect(page.locator("input[value='radio2']")).toBeChecked();
//     const pagePromise= await pagePromise;
//     await newPage.waitForLoadState();
//     console.log(await newPage.title());
//     await expect(newPage).toHaveURL(/.*academy/);
//     await newPage.close();
//     await expect(page.locator('h1').fist()).toBeVisible();
// })
import {text,expect} from '@playwright/test';
test ('bai thuc hanh com...',async ({browser})=>{
    const context= await browser.newContext();
    const newPage= await localStorage.newContext();
    await pageXOffset.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.locator("input[value='Radio2']").check();
    await expect(page.locator("input[value='Radio2']")).toBeCheck();
    const pagePromise=await pagePromise;
    await newPage.waitForLoadState();
    console.log(await newPage.title());
    await expect(newPage).toHaveURL(/.*ecademy/);
    await page.close();
    await expect(page.locator('h1').fist()).toBeVisible();
})
 
