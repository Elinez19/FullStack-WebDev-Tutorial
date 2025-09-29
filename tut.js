"use strict";
// What is javascript?
// Javascript is a programming language that helps add interactivity to your website.
// How does javascript work?
// Javascript works by executing code line by line.
// How to write javascript?
// Javascript can be written in three ways:
// 1. Inline javascript
// 2. Internal javascript
// 3. External javascript
// Inline javascript is written in the html tag using the script tag.
// Internal javascript is written in the html file using the script tag.
// External javascript is written in a separate javascript file.

// What is a variable?
// A variable is a container that stores a value.
// A value is a piece of data/information that is stored in a variable. it can generally be text or numbers or true/false values.
// How to declare a variable? In 3 steps:
// 1. Declare the variable using the var, let, or const keyword
// 2. Give the variable name
// 3. Assign the value to the variable
// Example:
// var, let, or const keyword + variable name + value

// var firstName = "Elijah"; // string
// var lastName = "Ndenwa"; // string
// var age = 20; // number
// var isStudent = false; // boolean
// var address = null;

// var city; // undefined

// document.getElementById("para1").innerHTML =
// "Hello " + firstName + "" + lastName + " " + " you are " + age + " years old";
// console.log(firstName, lastName, age, isStudent, address, city);
// alert("Enter your name");
// document.getElementById("para2").innerHTML = prompt("Enter your name");

// const para2 = document.getElementById("para2");

// area of a triangle
// const base = 10
// const height = prompt("Enter the height of the triangle");
// const area = (base * height) / 2;
// para2.innerHTML = "The area of the triangle is " + area;

// pythagorean theorem
// const sideA = 3;
// const sideB = prompt("Enter the length of the side B");
// const sideC = Math.sqrt(sideA ** 2 + sideB ** 2);
// para2.innerHTML = "The hypotenuse of the triangle is " + sideC;

// Rules for naming a variable:
// 1. The variable name can start with a letter or an underscore or a dollar sign
// 2. The variable name must not start with a number
// 3. The variable name must not contain spaces or hyphens
// 4. The variable name must not contain special characters or symbols
// 5. The variable name must not be a reserved keyword or a built-in function(e.g. var, let, const, function, if, else, etc.)
// 6. The variable name must be unique
// 7. The variable name must be descriptive
//  Name convention: the naming convention is the way we name our variables.
// 1. camelCase: firstName, lastName, age, isStudent(this is the most used convention and recommended in javascript)
// 2. snake_case: first_name, last_name, age, is_student(used mostly in python)
// 3. PascalCase: FirstName, LastName, Age, IsStudent(used in js classes)

// What are data types?
// A data type is a category of data that tells the computer how to interpret the data stored in a variable.
// Data types can be divided into two categories: primitive data types and non-primitive data types.
// There are 7 primitive data types and 3 non-primitive data types in javascript:
// A. Primitive data types:
// 1. Number: a number can be an integer or a decimal number. a numerical value.
// 2. String: a string is a sequence of characters/text enclosed in quotes.
// 3. Boolean: a boolean is a true/false value. represents 2 possible values: true or false.
// 4. Null: null is a value that is not defined. it is an intentional absence of value.
// 5. Undefined: a undefined is a value that is not defined. it is a variable that has been declared but not assigned a value.
// 6. Symbol: a symbol is a unique and immutable primitive value and may be used as the key of an Object.
// 7. BigInt: a bigint is a large integer. it is a number that is greater than 2^53 - 1. it is used to represent numbers that are too large to be represented by a number data type.
// B. Non-primitive data types:
// 8. Object: an object is a collection of properties and methods.
// 9. Array: an array is a collection of multiple values.
// 10. Function: a function is a block of code that performs a task or runs a value.

// How to run javascript code?
// 1. Using the console.log() function: this is the most basic way to run javascript code. it is used to print a message to the console.
// reference the variable name to print the value to the console.

// console.log(firstName, lastName, age, isStudent, address, city, phoneNumber)

// 2. Using the alert() function: this is used to display a message in a popup window.

// alert(firstName, lastName, age, isStudent, address, city, phoneNumber)

// 3. Using the document.write() function: this is used to write a message to the html document.

// document.write(firstName, lastName, age, isStudent, address, city, phoneNumber)

// How to check the data type of a variable?
// 1. Using the typeof operator: this is used to check the data type of a variable.

// console.log(typeof firstName, typeof lastName, typeof age, typeof isStudent, typeof address, typeof city, typeof phoneNumber)

// Basic operators: Arithmetic operators, Assignment operators, Comparison operators, Logical operators, String operators, Conditional (ternary) operators.
// Operators are used to perform operations on variables and values.
// A. Arithmetic operators: are used to perform arithmetic operations on numbers.
// 1. Addition: +
// 2. Subtraction: -
// 3. Multiplication: *
// 4. Division: /
// 5. Modulus: %, remainder of the division of two numbers.
// 6. Exponentiation: **, power of a number.

// Arithmetic operations:
// let x = 10;
// let y = 19;

// 1. Addition:
// console.log(x + y); // 29
// 2. Subtraction:
// console.log(x - y); // -9
// 3. Multiplication:
// console.log(x * y); // 190
// 4. Division:
// console.log(x / y); // 0.5263157894736842 (a decimal number)
// 5. Modulus:
// console.log(x % y); // 10 (the remainder of the division of x by y)
// 6. Exponentiation:
// console.log(x ** y); // 10^19 (x to the power of y)

// B. Assignment operators: are used to assign values to variables.
// 1. Assignment: =, assigns a value to a variable.
// 2. Addition assignment: +=, adds a value to a variable.
// 3. Subtraction assignment: -=, subtracts a value from a variable.
// 4. Multiplication assignment: *=, multiplies a value to a variable.
// 5. Division assignment: /=, divides a value from a variable.
// 6. Modulus assignment: %=, gets the remainder of the division of a value from a variable.
// 7. Exponentiation assignment: **=, raises a value to the power of a variable.

// let a = 10;
// let b = 19;

// a = a + 4; //14
// console.log(a);
// a += 4;
// console.log(a);
// a -= 4;
// console.log(a)
// a *= 4;
// console.log(a)
// a /= 4;
// console.log(a)
// console.log(a)
// a %= 4;
// console.log(a)
// a **= 4;
// console.log(a)
// console.log(a)

// C. Comparison operators: are used to compare two values.
// 1. Greater than: >, checks if a value is greater than another value.
// 3. Less than: <, checks if a value is less than another value.
// 3. Greater than or equal to: >=, checks if a value is greater than or equal to another value.
// 4. Less than or equal to: <=, checks if a value is less than or equal to another value.
// 5. Not equal to: !=, checks if two values are not equal. checks only the value not the data type.
// 7. Loose equal to: ==, checks if two values are equal but of different data types. checks only the value not the data type.
// 8. Strict equal to: ===, checks if two values are equal and of the same data type. checks the value and the data type.

// let c = 10; // number
// let d = "10"; // string
// let e = 10; // number

// 1. Greater than:
// console.log(c > d);
// 2. Less than:
// console.log(c < d); // false
// 3. Greater than or equal to:
// console.log(c >= d); // true
// 4. Less than or equal to:
// console.log(c <= d); // true
// 5. Not equal to:
// console.log(c != d); // false
// 6. Loose equal to:
// console.log(c == d); // true(because the value is the same,it checks only the value not the data type)
// 7. Strict equal to:
// console.log(c === d); // false(because the value is the same but the data type is different,it checks the value and the data type)

// D. Logical operators: are used to perform logical operations on values.
// 1. AND: &&, checks if two values are true.(the ampersand is used to represent the logical AND operator)
//it returns true only if all conditions are true, otherwise it returns false.
// 2. OR: ||, checks if any of the condition is true.(the pipe is used to represent the logical OR operator)
//it returns true if any of the condition is true, otherwise it returns false.
// 3. NOT: !, checks if a value is not true.(the exclamation mark is used to represent the logical NOT operator)

// let name = "Elijah";
// let hasDriversLicense = false;
// let hasPassport = false;
// let isAdult = false;

// console.log(
//   name + " " + " is eligible to drive:",
//   hasDriversLicense || hasPassport || isAdult
// );

// console.log(name +  " " + " is eligible to drive" + " " , hasDriversLicense && hasPassport && isAdult) // false

// console.log(!hasPassport) // true

// E. Conditional Statements/Taking decisions: are used to perform different actions based on different conditions.
// 1. If statement: is used to execute a block of code if a condition is met
// 2. else statement: is used to execute a block of code if a condition is not met
// 3. else if statement: is used to execute a block of code if a condition is met and another condition is not met

// Template literal(``): is used to create a template for a string. it is a string that contains one or more placeholders. the placeholders are replaced with the values of the variables.
// let name = "Elijah";
// let hasDriversLicense = false;
// let hasPassport = false;
// let isAdult = true;

// if (hasDriversLicense) {
//   console.log(`${name} is eligible to drive `);
// } else if (hasPassport || isAdult) {
//   console.log(`${name} is still eligible to drive with a passport or an adult`);
// } else if (hasPassport || isAdult || hasDriversLicense) {
//   console.log(
//     `${name} is still eligible to drive with a passport or a drivers license or an adult`
//   );
// } else {
//   console.log(
//     `${name} is not eligible to drive without a passport or a drivers license or an adult`
//   );
// }

// if (hasDriversLicense) {
//   console.log(name + " " + " is eligible to drive");
// } else if (hasPassport && isAdult) {
//   console.log(
//     name + " " + " is only eligible to drive with a passport and an adult"
//   );
// } else if (hasPassport && isAdult && hasDriversLicense) {
//   console.log(
//     name +
//       " " +
//       " is only eligible to drive with a passport and a drivers license and an adult"
//   );
// } else {
//   console.log(
//     name +
//       " " +
//       " is not eligible to drive without a passport and a drivers license and an adult"
//   );
// }

/* code challenge 1: BMI calculator
Mark and John are trying to compare their BMI (Body Mass Index), which is calculated using the formula: BMI = mass / height ** 2 = mass / (height * height). (mass in kg and height in meter).

1. Store Mark's and John's mass and height in variables
2. Calculate both their BMIs using the formula (you can even implement both versions)
3. Create a boolean variable 'markHigherBMI' containing information about whether Mark has a higher BMI than John.

TEST DATA 1: Marks weights 78 kg and is 1.69 m tall. John weights 92 kg and is 1.95 m tall.
TEST DATA 2: Marks weights 95 kg and is 1.88 m tall. John weights 85 kg and is 1.76 m tall.

GOOD LUCK 😀
*/

// let markMass = 78;
// let markHeight = 1.69;

// let johnMass = 92;
// let johnHeight = 1.95;

// let markBMI = markMass / markHeight ** 2;
// let johnBMI = johnMass / johnHeight ** 2;
// console.log("Mark's BMI is " + markBMI + " and John's BMI is " + johnBMI);

// let markHigherBMI = markBMI > johnBMI;

// console.log("Mark has a higher BMI than John: " + markHigherBMI);

// let markMass = 78;
// let markHeight = 1.69;
// let johnMass = 92;
// let johnHeight = 1.95;

// let markBMI = markMass / markHeight ** 2;
// let johnBMI = johnMass / johnHeight ** 2;
// console.log("Mark's BMI is " + markBMI + " and John's BMI is " + johnBMI)
// let markHigherBMI = markBMI > johnBMI;
// console.log("Mark has a higher BMI than John: " + markHigherBMI)

////////////////////////////////////
// Coding Exercise #2

/*
Use the BMI example from Exercise #1, and the code you already wrote, and improve it:

1. Print a nice output to the console, saying who has the higher BMI. The message can be either "Mark's BMI is higher than John's!" or "John's BMI is higher than Mark's!"
2. Use a template literal to include the BMI values in the outputs. Example: "Mark's BMI (28.3) is higher than John's (23.9)!"

HINT: Use an if/else statement 😉

GOOD LUCK 😀
*/

// let markMass = 78;
// let markHeight = 1.69;
// let johnMass = 92;
// let johnHeight = 1.95;

// let markBMI = markMass / markHeight ** 2;
// let johnBMI = johnMass / johnHeight ** 2;

// if (markBMI > johnBMI) {
//   console.log(`Mark's BMI ${markBMI} is higher than John's BMI ${johnBMI}`);
// } else {
//   console.log(`John's BMI ${johnBMI} is higher than Mark's BMI ${markBMI}`);
// }

////////////////////////////////////
// Truthy and Falsy Values
// 1. Truthy: a truthy value is a value that is considered true when evaluated in a boolean context.
// 2. Falsy: a falsy value is a value that is considered false when evaluated in a boolean context.

// 2. Falsy: 0, "", null, undefined, NaN, false.

// let money = NaN;
// console.log(Boolean(money));
// if (money) {
//   console.log("I have money");
// } else {
//   console.log("I don't have money");
// }

////////////////////////////////////
// Coding Exercise #3

/*
There are two gymnastics teams, Dolphins and Koalas. They compete against each other 3 times. The winner with the highest average score wins the trophy!

1. Calculate the average score for each team, using the test data below
2. Compare the team's average scores to determine the winner of the competition, and print it to the console. Don't forget that there can be a draw, so test for that as well (draw means they have the same average score).

3. BONUS 1: Include a requirement for a minimum score of 100. With this rule, a team only wins if it has a higher score than the other team, and the same time a score of at least 100 points. HINT: Use a logical operator to test for minimum score, as well as multiple else-if blocks 😉
4. BONUS 2: Minimum score also applies to a draw! So a draw only happens when both teams have the same score and both have a score greater or equal 100 points. Otherwise, no team wins the trophy.

TEST DATA: Dolphins score 96, 108 and 89. Koalas score 88, 91 and 110
TEST DATA BONUS 1: Dolphins score 97, 112 and 101. Koalas score 109, 95 and 123
TEST DATA BONUS 2: Dolphins score 97, 112 and 101. Koalas score 109, 95 and 106

GOOD LUCK 😀
*/

// let dolphinsScore = (96 + 108 + 89) / 3;
// let koalasScore = (88 + 91 + 110) / 3;
// console.log(dolphinsScore, koalasScore);

// if (dolphinsScore > koalasScore && dolphinsScore >= 100) {
//   console.log("Dolphins win the trophy");
// } else if (koalasScore > dolphinsScore && koalasScore >= 100) {
//   console.log("Koalas win the trophy");
// } else if (
//   dolphinsScore === koalasScore &&
//   dolphinsScore >= 100 &&
//   koalasScore >= 100
// ) {
//   console.log("It's a draw");
// } else {
//   console.log("No team wins the trophy");
// }

////////////////////////////////////
// The switch Statement: is used to perform different actions based on different conditions.
// Syntax: switch(expression){}
// expression: the condition to be checked
// case: the value to be checked
// break: the break statement is used to exit the case statement
//  without the break statement, the code will continue to execute the next case statement
// default: the default statement is used to execute the code if the condition is not met

// const day = "friday";

// switch (day) {
//   case "monday":
//     console.log(`Learn web development`);
//     break;
//   case "tuesday":
//     console.log(`Learn html`);
//     break;
//   case "wednesday":
//     console.log(`Learn css`);
//     break;
//   case "thursday":
//     console.log(`Learn javascript`);
//     break;
//   case "friday":
//     console.log(`Learn react js`);
//     break;
//   default:
//     console.log(`It's a weekend`);
// }

////////////////////////////////////
//  Using the switch statement
// let dolphinsScore = (96 + 108 + 89) / 3;
// let koalasScore = (88 + 91 + 110) / 3;
// console.log(dolphinsScore, koalasScore);
// let winner = "";
// switch (winner) {
//   case dolphinsScore > koalasScore && dolphinsScore >= 100:
//     winner = "Dolphins win the trophy";
//     break;
//   case koalasScore > dolphinsScore && koalasScore >= 100:
//     winner = "Koalas win the trophy";
//     break;
//   case dolphinsScore === koalasScore &&
//     dolphinsScore >= 100 &&
//     koalasScore >= 100:
//     winner = "It's a draw";
//     break;
//   default:
//     winner = "No team wins the trophy";
// }
// console.log(winner);

////////////////////////////////////
// The Conditional (Ternary) Operator: is a shorter and more enhanced alternative to if, else if and else statements.

// const age = 20;
// age >= 18
//   ? console.log("You are eligible to vote")
//   : console.log("You are not eligible to vote");

////////////////////////////////////
// Coding Exercise #4

/*
Steven wants to build a very simple tip calculator for whenever he goes eating in a resturant. In his country, it's usual to tip 15% if the bill value is between 50 and 300. If the value is different, the tip is 20%.

1. Your task is to caluclate the tip, depending on the bill value. Create a variable called 'tip' for this. It's not allowed to use an if/else statement 😅 (If it's easier for you, you can start with an if/else statement, and then try to convert it to a ternary operator!)
2. Print a string to the console containing the bill value, the tip, and the final value (bill + tip). Example: 'The bill was 275, the tip was 41.25, and the total value 316.25'

TEST DATA: Test for bill values 275, 40 and 430

HINT: To calculate 20% of a value, simply multiply it by 20/100 = 0.2
HINT: Value X is between 50 and 300, if it's >= 50 && <= 300 😉

GOOD LUCK 😀
*/

// const bill = 430;

// let tip;
// if (bill >= 50 && bill <= 300) {
//   tip = bill * 0.15;
// } else {
//   tip = bill * 0.2;
// }
// const tip = bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;

// console.log(
//   `The bill was: ${bill}, the tip was ${tip} and the final value was ${
//     bill + tip
//   }`
// );

///////////////////////////////////////
// Introduction to Functions: is a block of code that performs a specific tasks. used to write reusable code.
// 1. Declare the function using the keyword function, give it a name and bracket(write the parameters here) and curly bracket{write the code you want to run here}
// 2. Invoke/Call/Run
// parameters are additional info or customization of our function. adding more properties to our function. inside(write parameters here). parameters are like variables.
// arguments are like values of parameters. we write arguments where we call/run/invoke the function

// return statement or keyword: is used to return values from a function

// callback function: is when a function is called inside another function

// function greetings(name, age) {
//   console.log(`Happy birthday to you ${name} and you're ${age} years old now`);
// }
// greetings("Elijah", 20);
// greetings("Bola", 19);
// greetings("John", 21);
// greetings("Grace", 29);

// function fruitProcessor(apple, orange) {
//   const juice = `Juice with ${apple} apples and ${orange} oranges`;
//   return juice;
// }

// const appleJuice = fruitProcessor(4, 0);
// console.log(appleJuice);
// const orangeJuice = fruitProcessor(0, 6);

///////////////////////////////////////
// Function Declarations vs. Expressions

// const fruitProcessor = function (apple, orange) {
//   const juice = `Juice with ${apple} apples and ${orange} oranges`;
//   return juice;
// };

// const appleJuice = fruitProcessor(4, 0);
// console.log(appleJuice);
// const orangeJuice = fruitProcessor(0, 6);
// console.log(orangeJuice);

///////////////////////////////////////
// Arrow functions

// const fruitProcessor = (apple, orange) => {
//   const juice = `Juice with ${apple} apples and ${orange} oranges`;
//   return juice;
// };

// const appleJuice = fruitProcessor(4, 0);
// console.log(appleJuice);
// const orangeJuice = fruitProcessor(0, 6);
// console.log(orangeJuice);

///////////////////////////////////////
// Functions Calling Other Functions

// function cutPieces(fruit) {
//   return fruit * 4;
// }

// function fruitProcessor(apple, orange) {
//   const applePieces = cutPieces(apple);
//   const orangePieces = cutPieces(orange);
//   const juice = `Juice with ${applePieces} apples and ${orangePieces} oranges`;
//   return juice;
// }

// const appleJuice = fruitProcessor(4, 2);
// console.log(appleJuice);
// const orangeJuice = fruitProcessor(2, 4);
// console.log(orangeJuice);

//  Coding Exercise #5

/*
Back to the two gymnastics teams, the Dolphins and the Koalas! There is a new gymnastics discipline, which works differently.
Each team competes 3 times, and then the average of the 3 scores is calculated (so one average score per team).
A team ONLY wins if it has at least DOUBLE the average score of the other team. Otherwise, no team wins!

1. Create an arrow function 'calcAverage' to calculate the average of 3 scores
2. Use the function to calculate the average for both teams
3. Create a function 'checkWinner' that takes the average score of each team as parameters ('avgDolhins' and 'avgKoalas'), and then logs the winner to the console, together with the victory points, according to the rule above. Example: "Koalas win (30 vs. 13)".
4. Use the 'checkWinner' function to determine the winner for both DATA 1 and DATA 2.
5. Ignore draws this time.

TEST DATA 1: Dolphins score 44, 23 and 71. Koalas score 65, 54 and 49
TEST DATA 2: Dolphins score 85, 54 and 41. Koalas score 23, 34 and 27

HINT: To calculate average of 3 values, add them all together and divide by 3
HINT: To check if number A is at least double number B, check for A >= 2 * B. Apply this to the team's average scores 😉

GOOD LUCK 😀
*/

// const calcAverage = (a, b, c) => (a + b + c) / 3;

// let scoreDolphins = calcAverage(44, 23, 71);
// let scoreKoalas = calcAverage(65, 54, 49);
// console.log(scoreDolphins);
// console.log(scoreKoalas);

// const checkWinner = function (avgDolphins, avgKoalas) {
//   if (avgDolphins >= avgKoalas * 2) {
//     console.log(`Dolphins win ${avgDolphins} vs ${avgKoalas}`);
//   } else if (avgKoalas >= avgDolphins * 2) {
//     console.log(`Koalas win ${avgKoalas} vs ${avgDolphins}`);
//   } else {
//     console.log(`No team wins`);
//   }
// };
// checkWinner(scoreDolphins, scoreKoalas);

///////////////////////////////////////
// Introduction to Arrays: is a collection of elements that are stored in a single variable.
// Syntax: const arrayName = [element1, element2, element3, ...];
// using square brackets to create an array. array literal syntax.
// using new Array()  array constructor syntax.
// elements are the values of the array.
// How to access the elements of an array: arrayName[index]:
// 1. Using square brackets and the index of the element.

// const friend1 = "John";
// const friend2 = "Jane";
// const friend3 = "Jim";
// const friend4 = "Jill";
// const friend5 = "Jack";

// const friends = ["John", "Jane", "Jim", "Jill", "Jack"];
// console.log(friends[0], friends[1], friends[2], friends[3], friends[4]);

// const birthYears = new Array(1991, 1992, 1993, 1994, 1995);
// console.log(
//   birthYears[0],
//   birthYears[1],
//   birthYears[2],
//   birthYears[3],
//   birthYears[4]
// );

// getting the length of an array: arrayName.length:
// console.log(friends.length);

// getting the last element of an array: arrayName[arrayName.length - 1]:
// console.log(friends[friends.length - 1]);

// changing the value of an array: arrayName[index] = value:
// friends[1] = "Harry";
// console.log(friends);

// const firstName = "Elijah";
// const elijahBio = [firstName, "Ndenwa", 2025 - 2003, friends];
// console.log(
//   elijahBio[0],
//   elijahBio[1],
//   elijahBio[2],
//   elijahBio[3][0],
//   elijahBio[3][1],
//   elijahBio[3][2],
//   elijahBio[3][3],
//   elijahBio[3][4]
// );

// console.log(
//   `${elijahBio[0]} ${elijahBio[1]} is ${elijahBio[2]} years old and has ${elijahBio[3].length} friends and is friends with ${elijahBio[3][0]}, ${elijahBio[3][1]}, ${elijahBio[3][2]}, ${elijahBio[3][3]}, ${elijahBio[3][4]}`
// );

///////////////////////////////////////
// Basic Array Operations (Methods): are used to perform operations on arrays.

// 1. push(): is used to add an element to the end of an array.
// const friends = ["John", "Jane", "Jim", "Jill", "Jack"];
// friends.push("Harry");
// console.log(friends);
// // 2. pop(): is used to remove the last element of an array.
// friends.pop();
// console.log(friends);

// // 3. unshift(): is used to add an element to the beginning of an array.
// friends.unshift("Grace");
// console.log(friends);

// // 4. shift(): is used to remove the first element of an array.
// friends.shift();
// console.log(friends);

// // 5. indexOf(): is used to find the index of the first occurrence of an element in an array. it returns the index of the element.
// console.log(friends.indexOf("Jane"));

// // 6. includes(): is used to check if an element exists in an array. it returns a boolean value.
// console.log(friends.includes("Jane"));

///////////////////////////////////////
// Coding Exercise #6

/*
Steven is still building his tip calculator, using the same rules as before: Tip 15% of the bill if the bill value is between 50 and 300, and if the value is different, the tip is 20%.

1. Write a function 'calcTip' that takes any bill value as an input and returns the corresponding tip, calculated based on the rules above (you can check out the code from first tip calculator challenge if you need to). Use the function type you like the most. Test the function using a bill value of 100.
2. And now let's use arrays! So create an array 'bills' containing the test data below.
3. Create an array 'tips' containing the tip value for each bill, calculated from the function you created before.
4. BONUS: Create an array 'total' containing the total values, so the bill + tip.

TEST DATA: 125, 555 and 44

HINT: Remember that an array needs a value in each position, and that value can actually be the returned value of a function! So you can just call a function as array values (so don't store the tip values in separate variables first, but right in the new array) 😉

GOOD LUCK 😀
*/

// function calcTip(bill) {
//   if (bill >= 50 && bill <= 300) {
//     return bill * 0.15;
//   } else {
//     return bill * 0.2;
//   }
// }

// console.log(calcTip(100));

// const bills = [125, 555, 44];
// console.log(bills[0], bills[1], bills[2]);

// const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
// console.log(tips[0], tips[1], tips[2]);

// const total = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];
// console.log(total[0], total[1], total[2]);

///////////////////////////////////////
// Introduction to Objects: is a collection of key-value pairs, which means a collection of properties and methods.
// Syntax: const objectName = {key1: value1, key2: value2, key3: value3, ...};
// objectName is the name of the object.
// key is the name of the property and value is the value of the property.
// methods are functions that are associated with the object.
// the this keyword is a reference to the object.
` `;
const elijahBio = {
  firstName: "Elijah",
  lastName: "Ndenwa",
  birthYear: 1990,
  friends: ["John", "Jane", "Jim", "Jill", "Jack"],
  calcAge: function () {
    return 2025 - this.birthYear;
  },
  getSummary: function () {
    return `${this.firstName} ${
      this.lastName
    } is ${this.calcAge()} years old and has ${
      this.friends.length
    } friends and is friends with 
    ${this.friends[0]}, ${this.friends[1]}, ${this.friends[2]}, ${
      this.friends[3]
    }, ${this.friends[4]}`;
  },
};

// How to access the properties of an object: object Name + dot + property name
console.log(
  elijahBio.firstName,
  elijahBio.lastName,
  elijahBio.age,
  elijahBio.friends[0],
  elijahBio.friends[1],
  elijahBio.friends[2],
  elijahBio.friends[3],
  elijahBio.friends[4]
);

// console.log(
//   `${elijahBio.firstName} ${
//     elijahBio.lastName
//   } is ${elijahBio.calcAge()} years old and has ${
//     elijahBio.friends.length
//   } friends and is friends with ${elijahBio.friends[0]}, ${
//     elijahBio.friends[1]
//   }, ${elijahBio.friends[2]}, ${elijahBio.friends[3]}, ${elijahBio.friends[4]}`
// );

console.log(elijahBio.getSummary());

///////////////////////////////////////
// Coding Exercise #7
/*
Let's go back to Mark and John comparing their BMIs! This time, let's use objects to implement the calculations! Remember: BMI = mass / height ** 2 = mass / (height * height). (mass in kg and height in meter)

1. For each of them, create an object with properties for their full name, mass, and height (Mark Miller and John Smith)
2. Create a 'calcBMI' method on each object to calculate the BMI (the same method on both objects). Store the BMI value to a property, and also return it from the method.
3. Log to the console who has the higher BMI, together with the full name and the respective BMI. Example: "John Smith's BMI (28.3) is higher than Mark Miller's (23.9)!"

TEST DATA: Marks weights 78 kg and is 1.69 m tall. John weights 92 kg and is 1.95 m tall.

GOOD LUCK 😀
*/

const mark = {
  fullName: "Mark Miller",
  mass: 78,
  height: 1.69,
  calcBMI: function () {
    return this.mass / this.height ** 2;
  },
};

const john = {
  fullName: "John Smith",
  mass: 92,
  height: 1.95,
  calcBMI: function () {
    return this.mass / this.height ** 2;
  },
};

console.log(mark.calcBMI(), john.calcBMI());

if (mark.calcBMI() > john.calcBMI()) {
  console.log(
    `${mark.fullName}'s BMI (${mark.calcBMI()}) is higher than ${
      john.fullName
    }'s BMI (${john.calcBMI()})!`
  );
} else {
  console.log(
    `${john.fullName}'s BMI (${john.calcBMI()}) is higher than ${
      mark.fullName
    }'s BMI (${mark.calcBMI()})!`
  );
}

// Scope: is the context in which a variable is declared. it is the environment in which a variable is declared. it determines the visibility and accessibility of a variable.
// Javascript variables have three types of scope:
// 1. Global scope: variables declared outside of any function or block. block is any code inside {}. these variables are accessible everywhere in the code.
// 2. Function scope: variables declared inside a function. these variables are accessible only inside the function.
// 3. Block scope: variables declared inside a block. these variables are accessible only inside the block.

// const globalScope = "global scope";

// if(true){
//   const blockScope = "block scope";
//   console.log(blockScope);
// }

// console.log(globalScope);
// console.log(blockScope);

// hoisting: is when a variable is used before it is declared.

// console.log(carName);

// let carName = "Toyota";
// carName = "Ford";
// console.log(carName);

// const carName2 = "Toyota";
// carName2 = "Ford";

///////////////////////////////////////
// Iteration: is the process of repeating a block of code a certain number of times.
// loop: is a block of code that is repeated a certain number of times.
// types of loop:
// 1. for loop: is a loop that is used to repeat a block of code a certain number of times.

// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);
// console.log(10);

// for (let i = 1; i <=10; i ++){
//   console.log(i)
// }

// for(let rep = 1; rep <=10; rep ++){
//   console.log(`Lifting weights repetition ${rep}`)
// }

///////////////////////////////////////
// Looping Arrays, Breaking and Continuing

// const elijahFriends = ["John", "Jane", "Jim", "Jill", "Jack"];

// for (let friend = 0; friend < elijahFriends.length; friend++) {
//   console.log(`${elijahFriends[friend]} is my friend`);
// }

// looping backwards

// for (let friend = elijahFriends.length - 1; friend >= 0; friend--) {
//   console.log(`${elijahFriends[friend]} is my friend`);
// }
