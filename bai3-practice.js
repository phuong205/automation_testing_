const { resolve } = require("path");


const openBrowsers =()=>{
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("bat dau chay chuong trinh");
            resolve();
        },2000);
    })
}
const login =()=>{
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("Dang nhap thanh cong");
            resolve();
        },2000);
    })
}
const runTestCase= async()=>{
    console.log("Bat dau viet test case");
    await openBrowsers();
    await login();  
    console.log("Kiem tra ket qua");
}
runTestCase();