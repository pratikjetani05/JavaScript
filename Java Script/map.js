const map = new Map()

map.set('IN' , "INDIA")
map.set('USA' , "UNITED STATES OF AMERICA")
map.set('SA' , "SOUTH AFRICA")
map.set('IN' , "INDIA")

// console.log(map);


for (const [key ,values] of map) {
    // console.log(key , ":-" ,values);
}

// for each loop


const coding = ["java","Java script", "Cpp","C"]

// codeing.forEach(function (val){
//     console.log(val);
// })


// using arrow function

// codeing.forEach( (item) => {
//     console.log(item);
//  })


// const mycode = [
//     {
//         languageName : "javascript",
//         Name : "js"
//     },
//     {
//         languageName : "java",
//         shortName : "java"
//     },
//     {
//         languageName : "payton",
//         shortName : "py"
//     }

// ]

// mycode.forEach( (item) => {
//     console.log(item.languageName);
// })

// ============================================================================================
// Filter function
//It is use for ture or false

const myNum = [1 , 2,3]

// const newNum = myNum.filter( (item) => item > 2 )

//object arrow function throw
// const newNum = myNum.filter( (item) => {
//     return item > 2
// } )


// ==========================================================================
// chaning in function


// const newNum = myNum
//                  .map( (num) => num * 10 )
//                  .map((num) => num+1)
//                  .filter( (num) => num >=40 )

// console.log(newNum);

// ========================================================================================
// reduce function

// const newNum = myNum.reduce( function(acc,currval){
//     console.log(`acc : ${acc} and current value: ${currval}`);
//     return acc + currval
// }, 0)

const newNum = myNum.reduce( (acc,currval) =>  acc + currval ,0)

console.log(newNum);

 