// QUESTIONS ON FUNCTION & ARRAY 
// ### LEVEL-1
//1. write a function sayHello() that prints "hello javascript".

function sayHello(){
console.log("hello javascript");
}
sayHello()

//2. create a function add(a,b)that return there sum and log the result.
function add(a,b){
 return a + b;
}
let ans = add(10,15);
console.log(ans); 

//3.write a function with a default parameter name ="Guest" that prints "hi <name>".
function greeting(guest ="Guest"){
   console.log(`hi ${guest}`)
}
greeting();

// 4.  use rest parameter to make a function that adds unlimited number.
 // by using reduce function .

// function addUnlimited(...nums){
//     let ans = nums.reduce(function (acc , val){
//         return acc + val ;

//     },1);
//     console.log(ans); 
// } 
// addUnlimited(1,2,3,4,5,6);

// by using forEach 

function addUnlimited(...nums) {
 let sum = 0;
  nums.forEach(function (val){
  sum = sum + val;
 });
 console.log(sum);
} 
addUnlimited(1,2,3);

//5. create an IIFE that print "I run instantly !".
(function(){
    console.log("I run instantly !");
})();

// 6. make a nested function where the inner one prints a variable from the outer one.
function parent(){
    let a = 12;
    function child(){
        console.log(a);
    }
    child();
}
parent();
 
//7. create an array of 5 fruits. add one at the end and remove one from beginning .

let arr=["apple", "guava","mango", "grapes","banana"];
arr.push("pear");
arr.unshift("orange");
console.log(arr);
//8. use a for loop to print all elements of an array .
arr=["apple", "guava","mango", "grapes","banana"];
for(let i=0 ;i<arr.length;i++){
    console.log(arr[i]);
}

//9. create an object person with keys name, age, city and print each key's value.
let obj ={
    name:"kaushal",
    age:"21",
    city:"pune",
};
for ( let key in obj){
    console.log(obj[key]);
}
// 10 . use setTimeout () to log "time's up! " after 2 second .
setTimeout(function(){
    console.log("Time's up");
},2000);