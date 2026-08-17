const username="admin";
let isLogin ="false";
console.log(`User ${username} chưa được đăng nhập`);
// function checkAge(yearOfBirth){
//     let currentYear=2024;
//     let age=currentYear-yearOfBirth;
//     return age;
// }
// let tuoi=checkAge(2005);
// console.log(`Tuoi cua toi la ${tuoi}`);
const checkAge=(yearOfBirth)=>{
    let currentYear=2026;
    let age=currentYear-yearOfBirth;
    return age;
}
let tuoi=checkAge(2005);
console.log(`Tuoi cua toi la ${tuoi}`);
const kiemtrasochan=(n)=>{
    if (n%2===0){
        return true;
    }
    else return false;
}
let so=34;
let socanktra=kiemtrasochan(so);
console.log(`So ${so} la so chan:${socanktra}`);
const kiemtrasoduong=(a)=>{
    if (a>0){
        return true;
    }
    else return false;
}
let sodo=-23;
let kiemtra=kiemtrasoduong(sodo)
console.log(`So ${sodo} la so duong ${kiemtra}`)
const chanle=(m)=>{
    if (m%2===0){
        return " so chan";
    }
    else return " so le";
}
let xacnhan=chanle(so);
console.log(`So ${so} la :${xacnhan}`);
const sosanh=(x,y)=>{
    if (x>y){
        return "x lon hon y";
    }
    else if (x<y){
        return "a nho hon y";
    }
    else return "x bang y";
};
let x=20;
let y=40
let kiemdinh=sosanh(x,y);
console.log(`${kiemdinh}`);

const namsinh =(yearOfBirth)=>{
    let currentYear=2026;
    tuoi=currentYear-yearOfBirth;
    if(tuoi>18){
        return "du tuoi";
    }
    else return"chua du tuoi";
}
let nsm=2010;
let yeucau=namsinh(nsm);
console.log(`vi tuoi cua ban la ${tuoi} nen ban ${yeucau}`);
