// FUNCTIONS in JAVASCRIPT: ⤵️

// ACCESSING ARGUMENTS: ⤵️

// function doSomething() {
//     console.log(arguments);
// }
// doSomething("shayaan", 21, "shayaan@gmail.com")

// ANOTHER WAY: ⤵️

// function doSomething() {
//     console.log(arguments[2]);
// }
// doSomething("shayaan", 21, "shayaan@gmail.com")

// NOTE: 
// function made by var like ⤵️

// a() cannot be called before the created function.
// var a = function(){} 


// UNDERSTANDING Function in JavaScript and why its widely used - ['parameters, arguments, rest parameters, hoisting, variable hoisting, function hoisitng']
// ⤵️
// function abcd (age, name) {
//     // ➡️parenthesis mein jo hai wo parameters hai
// }

// abcd(17, "js") ➡️ // arguments

// // Rest paramters ⤵️
// function abcd (a, b, ...c) {
//     // aise rest paramters likhe jaate hain ➡️ c wala array mein store kar rha hoga rest of the variables ko.
//     console.log(a,b,c);
    
// }
// abcd(1,2,3,4,5,6,7)

// HOISTING: ➡️  
// Variable Hoisting ➡️ Not possible
// ⤵️
// abcd();
// var abcd = function () {
//     console.log('variable hoisting');
//     // output: abcd() is not a function
// }

// Function Hoisting ➡️ Possible
// ⤵️
// abcd();
// function abcd (){
//     console.log('Function Hoisting');
// }

// Paramters in JavaScript - ['required, destructred, rest, default'] ➡️
// Required ⤵️
// function abcd({name, age}) {
//     console.log(name, age);
// }
// abcd ({name: "michael", age: 37});

// // Rest ⤵️
// function abcd (...val){
//     console.log(val);
    
// }
// abcd(1,2,3,4,5)

// Default ⤵️

// function abcd(a=0, b=0, c="default value/number") {
//     console.log(a, b, c);
// }
// abcd (1,2);

// Functions in JavaScript: ➡️
// Classic Functions, Nested Function (function within function), Scope Chain

// // Nested Function: ⤵️
// function ebg () {
//     function dae() {
//         console.log("dae run hua ebg ko run krne se");
//         console.log("isko bolte nested function");
//     }
//     dae();
// }
// ebg()

// // Scope Chaining: ⤵️
// let a = 10; // Ise kehte Global scope jise poore function mein kahi bhi use kar skte hain.
// function abcd() {   
//     let b = 11; // Ise kehte local scope jo chlega 95 se 100 ke beech tk.
//     function defg(){
//         console.log(b, "abcd ko call kra to defg chala");
//     }
//     defg()
// }
// abcd();


// // Pure Functions: ⤵️

// let a = 12;
// function abcd (val) {
//     console.log(val + 3);   
// }
// abcd (11)
// abcd (11)
// abcd (11)
// Teeno baar call karne pe a ki value change nhi hui, iska mtlb ye pure function hai. That's like (same Input pe = same Output)

// // Impure Functions: ⤵️
// function abcd (val){
//     console.log(val + Math.random());   
// }
// abcd (20);

// UNDERSTANDING Closures:
// Closure: ➡️ Ek function hai jo return karta hai ek function lekin returning function jo hai wo Parent function ka...koi vairable use karega.

// function abcd() {
//     let a = 10;
//     return function(){
//         console.log(a); // a jo hai parent function ka variable hai to, wo use ho rha hai
//     }
// }
