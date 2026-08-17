// Bai 2 kiem tra so chan
const kiemtrasochan=(n)=>{
    if (n%2===0){
        return "la so chan"
    }
    else return "khong la so chan"
}
let so=[4,7];
so.forEach(element => {
    let kiemtra=kiemtrasochan(element);
console.log(`${element} ${kiemtra}`);
});
// bai3:
const testData=[
    {username:'user1',role:'admin'},
    {username:'user2',role:'user'},
    {username:'user3',role:'visitor'}
]
for(const user of testData){
    if(user.role=='admin'){
        console.log(`Cap quyen quan tri cho ${user.username}`)
    }
    else if (user.role=='user'){
        console.log(`cap quyen han che cho ${user.username}`)

    }
    else console.log(`Cap quyen han nhu quan tri cho ${user.username}`)
}
// bai 4
await page.goto ('https://www.saucedemo.com/');
await page.getByPlaceholer('username').fill('standard_user');
await page.getByPlaceholer('Password').fill('secret_sauce');
await page.getByRole('button',{name:'Login'}).click();
await expect(page.getByText('Products')).toBeVisible();

// 1. Gõ lệnh: npx playwright codegen https://www.saucedemo.com/
// 2. Thao tác trên trình duyệt hiện ra:
// a. Click ô Username -> gõ standard_user.
// b. Click ô Password -> gõ secret_sauce.
// c Click nút Login.d. Khi vào trang trong, 
// click vào nút "Add to cart" của món hàng đầu tiên.
// 3. Nhìn sang cửa sổ Inspector
// , copy toàn bộ đoạn code trong phần body