//bai 2
import {test,expect} from '@playwright/test';
test('bai2-thuc hanh 8',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
    const checkbox= page.locator('#checkbox input');
    await expect(checkbox).toBeVisible();
    await page.getByRole('button',{name:'Remove'}).click();
    await expect(checkbox).toHaveCount(0);
    await expect(page.locator('#message')).toHaveText("It's gone!");
    const input=page.locator('#input-example input');
    await expect(input).toBeDisabled();
    await page.getByRole('button',{name:'Enable'}).click();
    await expect(input).toBeEnabled();
    await input.fill('Test Automation');
    await expect(input).toHaveValue('Test Automation');
})