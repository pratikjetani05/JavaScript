// var age; //variable can be redeclared & updated ==> A global scope variable
// let age; //variable cannot be redeclared but can be updated ==> A local/block scope variable
// const age; //variable cannot be redeclared or updated ==> A block scope variable

// console.log(age);

// const product = {
//     productImg: "https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     productName: "Parker jooter standard Ct ball pen",
//     productRating: 4.5,
//     productDeal:"Deal of the day",
//     productPrice: "$1000",
//     productDiscount: "10% off"
// }

// console.log(product["productName"]);
// console.log(product.productName);


// let num  = prompt("Enter the value");

// if(num % 5 === 0){
//     console.log("Number is divisible by 5");
// }else{
//     console.log("Number is not divisible by 5");
// }

// console.log(num);

// let marks = 92;

// if(marks >= 90 && marks <= 100){
//     console.log("A grade");
// }else if(marks >= 70 && marks < 89){
//     console.log("B grade");
// }else if(marks >= 60 && marks < 69){
//     console.log("C grade");
// }else if(marks >= 50 && marks < 59){
//     console.log("D grade");
// }else if (marks >= 0 && marks < 49){
//     console.log("E grade");
// }else{
//     console.log("Fail");
// }

//sum of 1 to n

// let n = 5;
// let sum = 0;
// for (let i = 1; i <= n; i++) {
//     sum = sum + i;
// }
// console.log(sum);

// for(let i=0; i<100; i++){
//     if(i % 2 === 0){
//         console.log(i);
//     }
// }


// let fullName = prompt("Enter your full name");

// console.log("@" + fullName + fullName.length);


// let marks = [20, 30, 40, 50, 60, 70, 80, 90, 100];

// for(let i=0; i< marks.length;i++){
//     console.log(marks[i]);
    
// }

// for(let ele of marks){
//     console.log(ele);
// }

// let sum = 0;
// for(let i=0; i< marks.length;i++){
//     sum = sum + marks[i];
    
// }

// OR 

// for(let ele of marks){
//     sum = sum + ele;
// }
// let avg = sum / marks.length;
// console.log(avg);


// let prices = [250, 645, 300, 900, 50];

// let i = 0;
// for (let ele of prices) {
//     let offer = ele / 10;
//     prices[i] = prices[i] - offer;
//     console.log(`After offer ${prices[i]}`);
//     i++;
// }

// for(let i=0; i<prices.length; i++){
//     let offer = prices[i] / 10;
//     prices[i] = prices[i] - offer;
   
// }

// console.log(prices);


// let foodItems = ["Apple", "Mango", "Banana", "Orange", "Grapes"];
// let marks = [20, 52, 12 ,30, 40, 50, 60, 70, 80, 90, 101];
// foodItems.push("Watermelon");

// foodItems.pop();

// marks.toString();

// marks.sort();


// console.log(marks);

// function countVowels(str){
//     let count = 0;
//     for(let i=0; i< str.length; i++){
//         if(str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u"){
//             count++;
//         }
//     }
//     return count;

   
// }

// let ans = countVowels("Pratik");
// console.log(ans);

// const countVowels = (str) => {
//     let count = 0;

//     for(const chat of str){
//         if(chat === "a" || chat === "e" || chat === "i" || chat === "o" || chat === "u"){
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countVowels("aeiou"));


// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// num.forEach(function (ele) {
//     console.log(ele*ele);
    
// })


// const marks = [95,72,93,85,56,99];

// const ans = marks.filter((val) => {return (val > 90)});

// console.log(ans);

// const btn = document.createElement("button");
// btn.innerText = "Click Me";
// btn.style.backgroundColor = "red";
// btn.style.color = "white";

// document.body.append(btn);


