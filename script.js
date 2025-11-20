// QUES  ON FUNCTION & ARRAY LEVEL -2
// 1. write a higher oder function runTwice(fn) that takes another function and executes it two times.

function runTwice(fn){
    fn()
    fn()
}
runTwice(function(){
    console.log("hello");
});

// 2. create pure function that always return the same output for given input and one impure function using a global variable .
function pure(a,b){
    console.log(a+b);
}
pure(1,2);
pure(1,2); 
let global = 0;
function impure(a){
 global++;
console.log(a + global);
}
impure(2);
impure(2);

// 3. write a function that uses object destructuring inside parameter to extract and print name and age.
function abcd({name , age}){
console.log(name, age );
} 
abcd({name:"kaushal",age :"21"});
//4. Demonstrate the difference between normal function and arrow function when used as object method (this issue ).

let obj={
 name :"KB",
 fnc: function(){
    console.log(this);
 },
 fnc2: ()=>{
    console.log(this);
 }
};
obj.fnc();
obj.fnc2();

// 5 . given an array of number , use map() to create a new array where each number is squared .
let array=[1,2,3,4,5,6];
let newArr = array.map(function(val){
    return val * val ;
});
console.log(newArr);

// 6. use filter() to get only even number from an array .
let arr = [1,2,3,4,5,6,7,8,9];
let newarr = arr.filter(function (val){
    return val % 2 !== 0;
});
console.log(newarr);

// 7. use reduce() to find the total salary from an array of number [1000,2000, 3000].
let salary = [10000,20000,30000];
let ans = salary.reduce(function(acc,val){
    return acc + val;
},0);
console.log(ans);
// 8. create an array of name and use some() and every () to test a condition (eg., all name longer than 3 chars).
let names = ["pol", "om", "ali","shanti"];
let ans1 = names.every(function(val){
    return val.length > 3 ;
});
let names2 = ["pol", "om", "ali","shanti"];
let ans2 = names.every(function(val){
    return val.length > 3 ;
});
//9. create an object user and test the behaviour  of object.freeze() and object.seal() by adding /changing keys.
let user ={
    name:"kaushal",
    age:"21",
    email:"kb@gmail.com"
};
Object.freeze(user);
user.name ="bhoge";
user.social ="instgram";

// 10. create a nested object (user -> address -> city) and access the city name inside it.
let obj1={
  user:{
    name:"hulk",
    address:{
     city:"bhopal",
    },
  },
};
let{city}= obj.user.address;