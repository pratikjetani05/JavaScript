const promiseOne = new Promise(function(resolve,reject){
    //Do an ssync task
    //Db calls, cryptography,network

    setTimeout(function(){
        console.log("Async task is completed");
        resolve()
    },1000)
})


//then is connected with the resolve
promiseOne.then(function(){
    console.log("Proimse consumed");
})

//Another way to create promise function

new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    },1000)
}).then(function(){
    console.log("Async 2 resolved");
})

const promiseThree = new Promise(function(resolve,reject){
    

    setTimeout(function(){
        //object or data pass in resolve
        resolve({username: "Pratik" ,email:"pj@gmail.com"})
    },1000)
})

promiseThree.then(function(user){
    console.log(user);
})


const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = false
        if(!error){
            resolve({username:"Pratik",password:"123"})
        }else{
            reject('ERROR: Something went wrong..')
        }
    },1000)
})

promiseFour.then(function(user){
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
}).catch(function(err){
    console.log(err);
}).finally(()=> console.log("Promise is finally resolved or rejected"))


const promiseFive = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username:"PJ",password:"123"})
        }else{
            reject('ERROR: Pj went wrong..')
        }
    },1000)
})

async function consumePromiseFive(){
    try {
       const response = await promiseFive
       console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()