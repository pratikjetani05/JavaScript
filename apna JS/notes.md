# 📘 JavaScript & DOM Notes

---

## 🔢 Arrays in JS
- 📌 Arrays are collection of data/items  
- 📌 Arrays are **heterogeneous** → can store different types of data  
- 📌 **Homogeneous** → can store only one type of data  

```js
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log(arr.length);
console.log(arr[5]);

arr[5] = "hello";
console.log(arr[5]);
console.log(arr);
```

## Arrays opration
```js
const arr = [1, 2, 3, 4, 5, 6, 7, 7];
const SName = ["Pratik", "Jhon", "Alex", "Sachin", "Rohit", "Dhoni"];
```

➕ push() → adds element at the end

➖ pop() → removes last element

🔼 unshift() → adds element at start

🔽 shift() → removes first element

🔍 indexOf() → returns index of element

🔗 concat() → merges arrays

✅ includes() → checks if element exists (true/false)

🔄 reverse() → reverses array

🔤 sort() → sorts array

```js
SName.push("Kohli");
SName.pop();
SName.unshift("Pratik");
SName.shift();
console.log(SName.indexOf("Alex"));
SName.concat("Pratik", "Jhon");
SName.includes("Pratik");
SName.reverse();
SName.sort();
```

```js
let ans = arr.find(num => num > 5);      // find element
let ans = arr.findIndex(num => num == 5); // find index
```

```js
let ans = arr.slice(2, 5);   // returns new array
let ans = arr.splice(2, 5);  // removes from original array
let ans = arr.join("-");

```
### Some & Every

- some() → at least one element passes condition

- every() → all elements pass condition

```js
let ans = arr.some(num => num > 15);
let ans = arr.every(num => num < 15);
```

### 🔁 Iteration

- forEach() → iterate (no modification)

- map() → iterate and return new array (can modify)

```js
SName.forEach(element => console.log(element));
SName.map(element => console.lo g(element));
```

```js
let ans = arr.filter(num => num % 2 == 0);
let ans = arr.map(num => num % 2 == 0);
let ans = arr.reduce((acc, num) => acc + num, 0);
```
