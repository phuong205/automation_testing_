// // mảng
// const sott =[5,9,10,122];
// console.log(sott[1]);
// // object
// const user={
//     name:"phuong",
//     email:"phuong@gmail.com",
//     isActive:false,
// }
// if (user.isActive){
//     console.log("Đang hoạt động");
// }
// else {
//     console.log("Không hoạt động");
// }
// // 
// console.log(user.email);
// const browsers=['Chromium', 'Firefox', 'WebKit'];
// for (const browserName of browsers){
//     console.log(`Đang chạy trên trình duyệt ${browserName}`);
// }
const testData =[
    {username:'user1',role:'admin'},
    {username:"user2",role:'user',},
    {username:"user3",role:'me',},
];
for (const user of testData) {
if(user.role=='admin'){
    console.log(`Cap quyen quan trij cho ${user.username}`);
}
else if (user.role=='user'){
    console.log(`Cap quyen han che cho ${user.username}`);

}
else {
     console.log(`Khong cap quyen cho ${user.username}`);
 }
}
import { test, expect } from '@playwright/test';

test('User Login', async({ page }) => {

await page.goto('https://the-internet.herokuapp.com/login'); 
await page.fill('#username', 'tomsmith'); 
await page.fill('#password', 'SuperSecretPassword!'); 
await page.click('button[type="submit"]'); });