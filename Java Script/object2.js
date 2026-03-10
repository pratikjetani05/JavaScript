//singleton
// Another way to vreate a object 
// object.create 
// The use of singleton use in this objects
//this is called constructor method to craete a object


const tinderUser = new Object() //Singalton object

// const tinderUSer = {} // Non-Singleton object

// console.log(tinderUser);


const newUser = {
    email : "pj@gmamil.com",
    fullname : {
      userfullname : {
      firstname :"Pratik",
      lastname : "Jetani"
    } 
  }
}

// console.log(newUser.fullname.userfullname.firstname);

const obj1 = { 1: "a" , 2: "b"}
const obj2 = { 3: "a" , 4: "b"}

// const obj3 = Object.assign({}, obj1, obj2)


//sparde object
const obj3 = { ...obj1, ...obj2}
// console.log(obj3);

// console.log(Object.keys(obj1));

// console.log(Object.values(obj1));

// console.log(obj1.hasOwnProperty('1'));

// ==========================================================================================================

//destructring of the objejct 

const course = {
  courseName : "Java script",
  email  : "pj@gamil.com"
}

// course.courseName

const {courseName: Name } = course

console.log(Name);