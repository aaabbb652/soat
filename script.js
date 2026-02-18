// setTimeOut , setInteval va Date
// settimeOut => vaqqt tugagach 1 marta ishlaydi
// setTimeOut(function, vaqt(nillisekund)) => 5000 = 5 soniya
// setTimeout(() =>{
//     console.log("Hello!");
    
// },5000)

// setTimeout(() => {
//     alert("Hello World")
// , 3000})


// setInterval har soniyada tohtamay ishlaydi
// setInterval(() => {
//     alert("joningga teggunimcha chiqaveraman")
// }, 2000)


// Date

let now = new Date

console.log(now);   //hozir
console.log(now.getDate()); //sana
console.log(now.getMonth()); //oy
console.log(now.getFullYear()); //yil
console.log(now.getDate()); //hafta kuni tartibi
console.log(now.getHours()); //soat
console.log(now.getMinutes()); // daqiqa
console.log(now.getSeconds()); // soniya
console.log(now.getMilliseconds()); // millisoniya
console.log(now.getTime()); // 1970 - yildan beri otgan millisoniyalar
console.log(now.getTimezoneOffset()); //  mintaqaviy vaqt 


//Practise

// let id = setInterval(() => {
//     let num = Math.floor(Math.random() * 50)
//     console.log(num);
    
// }, 1000)
// setTimeout(() => {
//     clearInterval(id)
//     console.log("Toxtadi");
    
// }, 5000)

// birthday
// let birthday = new Date("2026-02-19")

//  let birth = setInterval(() => {
//     let now = new Date();
//     let diff = birthday - now
//     if(diff <= 0 ){
//         console.log("Ramazon Muborak");
//         return;
        
//     }
//     let days = Math.floor( diff / (1000 * 60 * 60 * 24));
//     console.log(` Ramazonga ${days} kun qoldi`);
    
// }, 1);

// setTimeout(() => {
//     clearInterval(birth)
// }, 1)


let soat = now.getHours()
let minut = now.getMinutes()
let body = document.querySelector("body")
let box = document.querySelector(".box")


setInterval(() => {

    setInterval(() => {
    box.innerHTML = ` <div class="show">
        <h2 class="soat">${soat}</h2>
        <h2 class="soat">:</h2>
        <h2 class="minut">${minut}</h2>
    </div>`



   
    


},1000)

},1000)
















