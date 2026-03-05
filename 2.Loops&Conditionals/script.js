// PROBLEM 1: Print 1 to 10---------------------

// let num = 1;
// while (num <= 10) {     // I forgot to put  curly braces. LOL!!
//     console.log(num);
//     num++;
// }

// USING FOR LOOP+
// for (let num = 1; num <=10 ; num++) {
//     console.log(num);
// }

// PROBLEM 2: PRINT ONLY EVEN NUMBERS (USE A LOOP & CONDITION TO PRINT ONLY EVEN ONES)--------------------------------------

// for ( let i=1; i<21; i++) {
//     if (i%2 === 0) {
//         console.log(i);
//     }
// }

// Using while-loop:
// let evn = 0;
// while (evn <= 10) {
//   console.log(evn);
//   evn+=2;
// }

// PROBLEM 3: PRINT NUMBERS FROM 10 TO 1 REVERSE LOOP WITH A DECREMENT--------------------

// // USING FOR LOOP:
// for(let i=10; i>0; i--) {
//     console.log(i);
// }

// // USING WHILE LOOP:
// let i = 10;
// while(i>0){
//     console.log(i, "yes");
//     i--;
// }

// PROBLEM 4: PRINT THE WORD "yes" 5 TIMES REPEAT USING LOOP--------------------

// // USING FOR LOOP:
// for(let i=1; i<=5; i++) {
//     console.log(i, "yes");
// }

// // USING WHILE LOOP:
// let i = 1;
// while (i <=5) {
//     console.log(i, "yes");
//     i++;
// }

// PROBLEM 5: ASK USER FOR A NUMBER and SAY IF IT IS POSITIVE OR NEGATIVE--------------------

// let i = prompt("Type your numebr: "); //Prompt se kuch bhi maango-ge to wo STRING mei deta hai!
// // i = Number(i);
// // i = parseInt(i);
// // Ya ek kaam kro  +prompt krke use karo

// if (i > 0) {
//   console.log("Positive");
// } else if (i < 0) {
//   console.log("Negative");
// }
// else console.log("Ok, Spaces, Cancel.. ye sb chhod or input de ");

// PROBLEM 6: Browser mein Ok, Spaces aur Cancel jaise prompt ko dene ke respect mein --------------------

// let kuch = prompt("Kuch Bataao!");

// if (kuch === null) {
//     console.error("Cancelled");
// }
// else {
//     if(kuch.trim() === "") {
//         console.error("Ok, blank spaces");
//     }
// }

// PROBLEM 7: Ask user’s age and check if eligible to vote If age >= 18 → “Eligible”, else → “Not eligible”

// let userAge = prompt("Enter your age");
// // let check = userAge >= 18 ? "Eligible" : "Not eligible";

// if (userAge === null) {
//   console.error("User clicked cancel!");
// } else if (userAge.trim() === "") {
//   console.error("User clicked Ok or given blank space");
//   userAge = Number(userAge);
// } else if (isNaN(userAge)) {
//   console.error("Please enter a number");
// } else if (userAge >= 18) {
//   console.log("User Eligible");
// } else console.log("User not eligible");

// console.log(userAge);

// PROBLEM 8: Print multiplication table of 5. Use loop to print 5 × 1 to 5 × 10.

// for(let i=1; i<=10; i++){
//   // console.log("5","x",i,"=", 5*i);
//   console.log(`5 x ${i} = ${5*i}`);
// }

// PROBLEM 9: Count how many numbers between 1 and 15 are greater than 8 Loop and count conditionally.

// let count = 0;
// for (let i=1; i<=15; i++){
//   if (i>8){
//     console.log(`${i}`);
//     count++;
//   }
// }
// console.log(`Total numbers count = ${count}`);
// console.log();

// PROBLEM 10: Ask user for password and print access status Hardcoded correct password. Compare with user input.

// let password = "abc123";
// let userPassword = prompt(`Enter your password`);

// if (userPassword === password) {
//   console.log(`Access Granted ✔️ ${password}`);
// } else if (userPassword === null) {
//   console.log("Operation Canceled!");
// } else if (userPassword.trim() === "") {
//   console.log(`Please enter a valid password!`);
// } else console.log(`Password incorrect. Access Denied!`);

// PROBLEM 11: Allow only 3 attempts to enter correct password. If user gets it right early, stop. If not → “Account locked”

// let password = "abc123";

// for (let attempt = 1; attempt <= 3; attempt++) {
//   let userPassword = prompt("Enter Your Password");

//   // Cancel button
//   if (userPassword === null) {
//     console.log("Operation Canceled!");
//     break;
//   }

//   // Empty input
//   if (userPassword.trim() === "") {
//     console.log("Please enter a valid password O_K!");
//     continue;  // do NOT break and count as wrong attempt
//   }

//   // Correct password
//   if (userPassword === password) {
//     console.log(`Access Granted ✔️`);
//     break;
//   }

//   // Wrong password
//   if (attempt === 3) {
//     console.log("Attempt limit reached. Account Locked!");
//   } else {
//     console.log("Password mismatch.. Try again!");
//   }
// }

// PROBLEM 12: Ask user for words until they type “stop”. Count how many times they typed “yes”. Loop until "stop" is typed. Count "yes".

// let count = 0;
// let word = "";
// while (word == "") {
//   let word = prompt("Enter a word bro..");

//   if (word === "stop") {
//     console.log("Operation HALTED!");
//     break;
//   }
//   if (word === "yes") {
//     count++;
//     console.log(`${count} YES`);
//   }
//   if (word == null) {
//     console.log("Operation CANCELLED!");
//     break;
//   }
//   if (word == "") {
//     console.log("why not Type any word");
//   }
// }
// alert(`Total ${count} YES`);

// PROBLEM 13: Print numbers divisible by 7 from 1 to 50. Use modulo % and loop.

// let result = "";
// for (let i = 1; i <= 50; i++) {
//   if (i % 7 === 0) {
//     result += i + " ";
//   }
// }
// console.log(result);

// PROBLEM 14: Sum of all odd numbers from 1 to 30. Add only odd numbers. Print final sum.

// let sum = 0;
// for(let i = 1; i <= 30; i++) {
//   if (i % 2 !== 0) {
//     sum += i;
//   }
// }
// console.log(`TOTAL SUM: ${sum}`);

// PROBLEM 15: Keep asking number until user enters an even number. Use while loop. Stop only if input is even.

// let num = parseInt(prompt("Enter a number:"));

// while (num % 2 !== 0) {
//     num = parseInt(prompt("That's not even. Enter an even number:"));
// }

// alert("Thank you! You entered an even number: " + num);

// PROBLEM 16: Print numbers between two user inputs. Input start and end using prompt() → print all between.

// let start = parseInt(prompt("First number bolo"));
// let end = parseInt(prompt("Second number bolo"));

// if (start > end) {
//   console.error("start cannot be greater than end");
// }
// for (let i = start; i <= end; i++) {
//   console.log(i);
// }

// PROBLEM 17: Print only first 3 odd numbers from 1 to 20. Use loop. Stop with break after 3 odd prints.

// let count = 0;
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 !== 0) {
//         console.log(i);
//         count++;
//     }
//     if (count === 3) break;
// }

// PROBLEM 18: Ask user 5 numbers. Count how many are positive. Use loop + condition + counter.

// let counter = 0;
// positiveCounter = 0;
// while (counter !== 5) {
//   let num = parseInt(prompt(" five numbers bolo"));
//   counter++;

//   if (num > 0) {
//     positiveCounter++;
//   }

//   if (counter === 5) break;
// }
// console.log(`Total positive numbers: ${positiveCounter}`);

// PROBLEM 19: ATM Simulator – Allow 3 withdrawals. Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”


// let balance = 1000;
// let flag = false;

// let counter = 0;
// while (balance > 0 && counter !== 3) {
//   let withdrawalAmount = parseFloat(prompt("Amount batao"));
//   counter++;
//   if (withdrawalAmount <= balance) {
//     balance -= withdrawalAmount;
//   } else {
//     flag = true;
//     break;
//   }
// }

// if (flag === true) {
//   console.log("Insufficient balance");
// }
// console.log(`Current Balance: ${balance}`);