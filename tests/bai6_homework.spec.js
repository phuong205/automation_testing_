import {test,expect} from '@playwright/test';
test ('thuc hanh xu ly test',async({page,context})=>{
    await page.goto('https://the-internet.herokuapp.com/windows');
    const [newPage]= await Promise.all([
        context.waitForEvent('page'),
        await page.getByText('click here').click()
    ])
    await newPage.waitForLoadState();
    await expect(newPage.locator('h3')).toHaveText('New Window');
    await newPage.close();
    await expect(page.locator('h3')).toHaveText('Opening a new window');
})