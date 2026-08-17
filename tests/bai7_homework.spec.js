
import {test,expect} from '@playwright/test';
test('form dang ky ',async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form',{timeout:15000});
    await page.getByPlaceholder('First Name').fill('Nguyen');
    await page.getByPlaceholder('Last Name').fill('Phuong');
    await page.getByPlaceholder('name@example.com').fill('phuong@gmail.com');
    await page.locator('label[for="gender-radio-1"]').click();
    await page.getByPlaceholder('Mobile Number').fill('0987654321');
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__year-select').selectOption('2000');
    await page.locator('.react-datepicker__month-select').selectOption('0');
    await page.locator('.react-datepicker__day--015:not(.react-datepicker__day--outside-month)').click();
    await page.locator('input[type="file"]').setInputFiles('file.txt');
    await page.getByRole('button',{name:'Submit'}).click();
    const modal=page.locator('.modal-content');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Nguyen Phuong');
})