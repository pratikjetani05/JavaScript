//Method of  the array or function


const arr = [0,1,2,3,4,5,6]

console.log("A", arr);


// In the slice method the range value are print and main arr are not change
const arrn1 = arr.slice(1,3)
console.log(arrn1);
console.log("B", arr);


// In the splice method main array are change with the function
const arrn2 = arr.splice(1,3)
console.log("C", arr);
console.log(arrn2);                            