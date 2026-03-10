# Interview Questions

## ✅ Reverse the String 
### Approch - 1
 ```js
 const reverseStr = (s) => {
    let result = ""
    for(let i=s.length-1; i>=0 ; i--)
        result += s[i] 
    return result;
}

const str="Pratik homw"
console.log(reverseStr(str));
```

### Approch - 2 --> Two Pointer
```js

const reverseStr = (s) => {
    let arr = str.split("")
    let left = 0;
    let right = arr.length -1;
    
    while(left < right){
        let temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp
        
        left++
        right--
    }
    return arr.join("")
}

const str="Pratik"
console.log(reverseStr(str));
```


## ✅ Dulpligate number in Array

### Approch-1
```js
const dupligateArr = (s) =>{
    let freq = {}
    let result = []
    
    for(let i=0; i<s.length; i++){
        if(freq[s[i]] === 1)
            continue
        else{
            result.push(s[i])
            freq[s[i]] = 1
        }
    }
    
    return result
}

const arr = [1,2,2,4,4,6,6,5,8,8,5];
console.log(dupligateArr(arr))
```
### Count the Vowels 

```js
function countVowels(str){
    let count = 0;
    for(let i=0; i< str.length; i++){
        if(str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u"){
            count++;
        }
    }
    return count;
}

let ans = countVowels("Pratik");
console.log(ans);
```


### Reverse the long string

```js
function reverseWords(s) {
    let arr = s.split(" ");
    let result = "";

    for(let i = arr.length - 1; i >= 0; i--) {
        result += arr[i] + " ";
    }

    return result.trim(); // trim for the last I letter after space
}

console.log(reverseWords("I love my India")); // output:- India my love I
```

### Check given arrays elements are same or not

```js
function equalArr(arr1, arr2){
    if(arr1.length !== arr2.length){
        return false;
    }

    let freq1 ={}
    let freq2 ={}
    for(let i=0; i<freq1.length; i++){
        freq1[arr1[i]] = freq1[arr1[i]] + 1 || 1
        freq2[arr2[i]] = freq2[arr2[i]] + 1 || 1
    }
    
    for(let key in freq1){
        if(freq1[key] !== freq2[key]){
            return false;
        }
    }
    return arr1.sort();    
}
let a = [1,0,3,4,2]
let b = [2,4,0,1,3]

console.log(equalArr(a,b));
```