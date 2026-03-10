// 1️⃣ Reverse a String (without using built-in reverse)
// function reversestr(s) {
//     let result = "";

//     for (let i = s.length - 1; i >= 0; i--) {
//         result += s[i];   // append character
//     }

//     return result;
// }

// const str = "Pratik";
// console.log(reversestr(str));

// 2️⃣ Check Palindrome (string or number)

// function palindromenum(s) {
//     let result = "";

//     for (let i = s.length - 1; i >= 0; i--) {
//         result += s[i];   // append character
//     }

//     return result === s;
// }

// const num = "level";
// console.log(palindromenum(num))

// 3 Find Missing Number from Array 1–N

// function missnum() {
//     let n = arr.length + 1;
//     let total = n * (n + 1) / 2
//     let sum = arr.reduce((a,b) => a + b, 0)
//     return total - sum
// }

// const arr = [1,2,4,5,6]
// console.log(missnum(arr));

// 4️⃣Count Vowels in a String

// function countvowel(s) {
//     let count =0;
//     for(let i=0;i<s.length;i++){
//         if(s[i] === "a" || s[i] === "e" || s[i] === "i" || s[i] === "o" || s[i] === "u"){
//             count++;
//         }
//     }

//     return count;
// }

// const str = "interview"
// console.log(countvowel(str));

// 5️⃣ Remove duplicates from array

// function rmvdup(a){
//     return [...new Set(a)];
// }

// let arr= [1,2,2,3,4,4]
// console.log(rmvdup(arr));

// OR

// function rmvdup(s){
//      let freq = {}
//     let result = []

//     for(let i=0; i<s.length; i++){
//         if(freq[s[i]] === 1)
//             continue
//         else{
//             result.push(s[i])
//             freq[s[i]] = 1
//         }
//     }

//     return result
// }

// 6️⃣ Find 2 numbers whose sum = target

// function findsum(arr){
//     let result = []
//     for(let i=0; i<arr.length; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i] + arr[j] === target){
//                 result.push([arr[i],arr[j]])
//             }
//         }
//     }
//     return result
// }

// let arr = [2, 7, 11, 15]
// let target = 9
// console.log(findsum(arr));

// 7️⃣ FizzBuzz

// function fiz(s){
//     let result = []
//     for(let i=1; i<=s; i++){
//         if(i % 3 === 0 && i % 5 === 0){
//             result.push("FizzBuzz")
//         }
//         else if(i % 3 === 0){
//             result.push("Fizz")
//         }
//         else if(i % 5 === 0){
//             result.push("Buzz")
//         }
//         else{
//             result.push(i)
//         }
//     }
//     return result
// }

// let str = 5
// console.log(fiz(str));

// 8️⃣ Fibonacci Series (first N numbers OR nth value)

// function fib(s){
//     let result = [0,1]
//     for(let i=2; i<s; i++){
//         result.push(result[i-1] + result[i-2])
//     }
//     return result
// }

// let num = 8
// console.log(fib(num));

// 9️⃣ Factorial using loop & recursion

// function fact(n){
//     let result = 1
//     for(let i=1; i<=n; i++){
//         result = result * i
//     }
//     return result
// }
// let num = 5
// console.log(fact(num));

// 🔟 Find the frequency of each character in a string

// function freqstr(s){
//     let freq = {}
//     for(let i=0; i<s.length; i++){
//         freq[s[i]] = freq[s[i]] + 1 || 1
//     }
//     return freq
// }

// let str = "hello"
// console.log(freqstr(str));

// 16️⃣ Print pyramid pattern
//    *
//   ***
//  *****
// *******

// function pyramid(n){
//     for(let i=1; i<=n; i++){
//         let result = ""
//         for(let j=1; j<=n-i; j++){
//             result += " "
//         }
//         for(let k=1; k<=2*i-1; k++){
//             result += "*"
//         }
//         console.log(result)
//     }
// }

// let num = 5
// pyramid(num);

// 17️⃣ Anagram check

// function anagram(s1,s2){
//     if(s1.length !== s2.length){
//         return false
//     }
//     let freq1 = {}
//     let freq2 = {}
//     for(let i=0; i<s1.length; i++){
//         freq1[s1[i]] = freq1[s1[i]] + 1 || 1
//         freq2[s2[i]] = freq2[s2[i]] + 1 || 1
//     }
//     for(let key in freq1){
//         if(freq1[key] !== freq2[key]){
//             return false
//         }
//     }
//     return true
// }

// let s1 = "listen"
// let s2 = "silent"
// console.log(anagram(s1,s2));

// 18️⃣ Sort array without using sort()

// function sortarr(arr){

//     for(let i=0; i<arr.length; i++){
//         for(let j=0; j<arr.length-i-1; j++){
//             if(arr[j] > arr[j+1]){
//                 let temp = arr[j]
//                 arr[j] = arr[j+1]
//                 arr[j+1] = temp
//             }
//         }
//     }
//     return arr
// }

// let arr = [1, 2, 3, 4 , 6, 7,10, 5,8, 9];
// console.log(sortarr(arr));

// 19️⃣ Find max & min in array (no built-ins)

// function maxmin(arr){
//     let max = arr[0]
//     let min = arr[0]
//     for(let i=1; i<arr.length; i++){
//         if(arr[i] > max){
//             max = arr[i]
//         }
//         if(arr[i] < min){
//             min = arr[i]
//         }
//     }
//     return [max,min]
// }

// let arr = [ 4 ,1, 2, 3, 6, 7,10, 5,8, 9];
// console.log(maxmin(arr));

// 20️⃣ Count words in a sentence

// function countwords(s){
//     let words = s.split(" ")
//     let freq = {}
//     for(let i=0; i<words.length; i++){
//         freq[words[i]] = freq[words[i]] + 1 || 1
//     }
//     return freq
// }

// let str = "hello how are you"
// console.log(countwords(str));

//Print ALL Subarrays of an Array

// let arr = [1, 2, 3];

// for (let i = 0; i < arr.length; i++) {
//     let sub = [];
//     for (let j = i; j < arr.length; j++) {
//         sub.push(arr[j]);
//         console.log(sub);
//     }
// }


// *
// **
// ***
// ****

// function pattern(num) {
//   for (let i = 1; i <= num; i++) {
//     let result = "";
//     for (let j = 1; j <= i; j++) {
//       result += "*";
//     }
//     console.log(result);
//   }
// }

// let num = 4;
// pattern(num);

// function pattern(num) {
//   for (let i = 1; i <= num; i++) {
//     let result = "";
//     for (let j = 1; j <= i; j++) {
//       result += j;
//     }
//     console.log(result);
//   }
// }

// let num = 4;
// pattern(num);


// function pattern(num){
//     for(let i=1; i<num; i++){
//         let result = ""
//         for(let j=1; j<= num-i; j++){
//             result += " "
//         }
//         for(let k=1; k <= 2*i-1; k++){
//             result += "*"
//         }
//         console.log(result)
//     }
//     for(let i=num - 1; i >= 1; i--){
//         let result = ""
//         for(let j=1; j<= num-i; j++){
//             result += " "
//         }
//         for(let k=1; k <= 2*i-1; k++){
//             result += "*"
//         }
//         console.log(result)
//     }

// }

// let num = 10;
// pattern(num)




// function reverseWords(s) {
//     let arr = s.split(" ");
//     console.log(arr);
//     let result = "";

//     for(let i = arr.length - 1; i >= 0; i--) {
//         result += arr[i]+ " ";
//     }

//     return result.trim(); // trim for the last I letter after space
// }

// console.log(reverseWords("I love my India")); // output:- India my love I