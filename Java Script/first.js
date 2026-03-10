console.log(5);


let promise = new Promise(function(resolve){
    setTimeout(function(){
       
        resolve()
    },1000)
    
})
.then(() => console.log(6))

console.log(10);
console.log(11);

let promis = new Promise(function(resolve){
    setTimeout(function(){
       
        resolve()
    },2000)
    
})
.then(() => console.log(7))








console.log(12);