// // Arrays:
// // Level 1 – Basic Function, Array & Object Code Tasks (Easy)

// // Functions on Arrays - [push, pop, shift, unshift, indexOf, array destructuring, filter, some, map, reduce, spread operator, slice, reverse, sort, join, toString ]

// // let arr = [1,2,3,4,5]
// // console.log(arr);

// // let arr = [1, 2, 3, 4, 5];
// // let arr2 = arr.filter(function (val) {
// //   return val < 3;   // condition ke hisaab se return kar rhe hote hain.
// // });

// // Write a function sayHello() that prints Hello JavaScript.

// let sayHello = () => {
//   console.log("Hey! JavaScript");
// };
// sayHello();

// //  Create a function `add(a, b)` that returns their sum and log the result.
// let add = (a, b) => {
//   return a + b;    //RETURN Ka Use Case Clear haina!
// };
// let x = add(2, 3);
// console.log("sum:", x);

// //  Write a function with a default parameter `name = "Guest"` that prints `"Hi <name>"`.
// function greetings(guest = "guest") {
//   console.log(`Hi ${guest}`);
// }
// greetings();

// //  Use rest parameters to make a function that adds unlimited numbers.

// USING FOR-EACH method ⤵️
// function addUnlimited(...nums) {
//   let sum = 0;
//   nums.forEach(function (val) {
//     sum += val;
//   });
//   console.log(sum);
// }
// addUnlimited(1, 3, 5);

// // Solving 👆 Using FOR loop: ⤵️
// function addUnlimited(...nums){
//   let sum = 0;
//   for(i=0; i<nums.length; i++) {
//     sum += nums[i];
//   }
//   console.log(sum);

// }
// addUnlimited(1,2,3)

// // Solving 👆 Using REDUCE method: ⤵️
// // Reduce ka use tab karte hain jab aapko array se single value Bananaa ho
// function addUnlimited(...nums) {
//   let ans = nums.reduce(function (accumulator, val) {
//     return accumulator + val;
//   }, 0);
// console.log(ans);
// }

// addUnlimited(1,2,3,4,5)

// // Create an IIFE that prints "I run instantly!"
// (function () {
//   console.log("I run instantly");
// })();

//  Make a nested function where the inner one prints a variable from the outer one.

// function parent() {
//   let a = 3;
//   function child() {
//     console.log(a);
//   }
//   child();
// }

// parent();

//  Create an array of 5 fruits. Add one at the end and remove one from the beginning.

// let arr = ["apple", "mango", "banana", "orange", "guava"];
// console.log("Pehle", arr, "tha");

// arr.push("fresh apple");
// arr.unshift("grapes");

// console.log("Ab", arr, "hogya");

// //  Use a `for` loop to print all elements of an array.
// let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
// for (let i = 0; i < arr1.length; i++) {
//   console.log(arr1[i]);
// }

// // Create an object `person` with keys `name`, `age`, and `city`, and print each key’s value.

// let person = {
//   name: "Shayaan",
//   age: 24,
//   city: "Rampur",
// };

// console.log(person);

// // 👆 ANOTHER WAY OF SOLVING: ⤵️
// for (key in person) {
//   console.log(person[key]);
// }

// // Use `setTimeout()` to log `"Time’s up!"` after 2 seconds.

// setTimeout(() => {
//   console.log("Time is up!");

// }, 2000);

// -------------------------------------------------------------------------------------------------------------------------------------------------

// Level 2 – Functional Thinking & Logic Tasks(Intermediate)

//  1. Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.

// Higher-Order Function:
// function runTwice(fn) {
//   // ye runTwice named function ek function 'fn' accept karega
//   fn();
//   fn();
// }
// runTwice(function () {
//   console.log("hey js");
// });

//  2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

// // Pure:
// function pure(a, b) {
//   return a + b;
// }
// let pfn = pure(2, 8);
// console.log(pfn);

// // Impure:
// let global = 0;
// function impure(a) {
//   global++;
//   console.log(a + global);
// }
// impure(119);
// impure(119);

//  3. Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.

// function destructuring(obj) {
//   console.log(obj.age);
// }
// destructuring({ name: "Shayaan", age: 21 });

// // ANOTHER WAY ⤵️
// function destructuring({name, age}) {
//   console.log(name, age);
// }

// destructuring({ name: "Shayaan", age: 21 });

//  4. Demonstrate the difference between normal function and arrow function when used as object methods (the `this` issue).

// NOTE: Kabhi bhi jab Object ke ander function banaoge aur uss inner function mein ek aur function agar bna rhe to Arrow function banaoge.

// Agar hum objects pe normal function use karte hain to 'this' ki value aati hai object ke barabar.
// Agar direct arrow function use karte hain to value aati hai window ke barabar.

// special case: Agar normal fn ke ander arrow fn banaya to 'this' ki value aati hai object ke barabar kyuki wo borrow karega apne parent se.
// Agar directly normal fn ke ander ek aur normal fn banaya to issue aati hai

// ----------------------------------------------------------------------------------------------------------------------------------------

//  5. Given an array of numbers, use `map()` to create a new array where each number is cube.

// let arr = [1, 2, 3, 4, 5];
// let arr2 = arr.map((val) => {
//   return val ** 3;
// });
// console.log(arr2);

//  6. Use `filter()` to get only even numbers from an array.

// let arr = [1, 2, 3, 4, 5, 8, 17, 18, 226, 7323, 283072];
// let arr2 = arr.filter((val) => {
//   return val % 2 == 0;
// });
// console.log(arr2);

//  7. Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.

// let arr = [1000, 2000, 3000];
// let arr2 = arr.reduce((acc, val) => {
//   return acc + val;
// }, 0);
// console.log(arr2);

//  8. Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 chars).

// const names = ["dholu", "bheem", "golu", "pp"];
// const someLongerThan3 = names.some((char) => char.length > 3);
// console.log(someLongerThan3);

// const everyLongerThan3 = names.every((char) => char.length > 3);
// console.log(everyLongerThan3);

//  9. Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.

// OBJECT.FREEZE:⤵️
// let user = {
//   name: "Shayaan",
//   age: 21,
//   city: "Rampur",
// };

// Object.freeze(user);
// user.age = 19;

// // OBJECT.SEAL:⤵️
// let user = {
//     name: "Shayaan",
//     age: 21,
//     city: "Rampur",
//   };

//   Object.seal(user);    // VALUE can be changed But NEW values cannot be added.
//   user.age = 19;

//  10. Create a nested object (`user → address → city`) and access the city name inside it.

// let obj = {
//   user: {
//     // name: "Shayaan",
//     address: {
//       city: "Rampur",
//     },
//   },
// };

// let { city } = obj.user.address;
