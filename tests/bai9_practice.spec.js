// import {test,expect} from '@playwright/test';
// test ('Demo',async({page})=>{
//     test.setTimeout(10000);
//     await page.goto('http://uitestingplayground.com/ajax');
//     await page.getByRole('button',{name:'Button Triggering AJAX Request'}).click();
//     const Message= page.locator('.bg-success');  
//     await expect(Message).toBeVisible({timeout:15000});
//     await Message.click();
// })

// Bam nut "Button...."
//Mot thong bao xanh la cay se hien ra sau 15s
//Click vao thong bao xanh do
 import {test,expect} from '@playwright/test';
test ('Demo',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
await page.getByRole('button', { name: 'Start' }).click();
// Bạn này sợ mạng lag nên cho ngủ 5 giây
// await page.waitForTimeout(5000);

// Sau đó mới kiểm tra chữ Hello World
await expect(page.locator('#finish')).toBeVisible({timeout:10000});
})
