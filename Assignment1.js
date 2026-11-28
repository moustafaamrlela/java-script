// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// • Output Example: 130
// let num = "123" ;
// num = Number(num) ;
// let result = num + 7 ;
// console.log(result)

// Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"
// let x = 0;
// if(!x){
//     console.log("invalid")
// }else{
//     console.log("valid")
// }

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9

// for(let i=0 ; i<10 ; i++){
//     if(i%2!=0){
//         console.log(i)
//     }
// }

// 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]
 
// const arr = [1 ,2 ,3 ,4 ,5]
// const newArr = arr.filter((num,index)=> {return num %2==0 });
// console.log(newArr);

// 5.Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]
// const arr1 =[1,2,3]
// const arr2 =[4,5,6]
// const arr3 = [...arr1,...arr2]
// console.log(arr3);


// 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

// let num = 2;
// switch (num) {
//     case 1:
//         console.log("sunday");
        
//         break;
//     case 2:
//         console.log("monday");
        
//         break;
//     case 3:
//         console.log("tuesday");
        
//         break;
//     case 4:
//         console.log("wednsday");
        
//         break;
//     case 5:
//         console.log("thursday");
        
//         break;
//     case 6:
//         console.log("friday");
        
//         break;
//     case 7:
//         console.log("saturday");
        
//         break;

//     default:
//         console.log("invalid input");
        
//         break;
// }


// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]
 
// let arr = ["a", "ab", "abc"]
// const newarr = arr.map((string, index) =>{return string.length});
// console.log(newarr);
    


// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”
// function check_div_3or5(num){
// if(num%3==0 && num%5==0 ){
//     console.log("Divisible by both");
// }
// if(num%3==0 && num%5!=0 ){
//     console.log("Divisible by 3 only");
// }
// if(num%3!=0 && num%5==0 ){
//     console.log("Divisible by 5 only");
// }
// if(num%3!=0 && num%5!=0 ){
//     console.log("not Divisible by 5 or 3 ");
// }

// }
// check_div_3or5(2)


// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)

// Input Example: 5
// Output Example: 25

// const square = (num) => num * num;
// console.log(square(5));



// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

// const person = {name: 'John', age: 25}
// function dustructursObject (person) {
//     console.log(`${person.name} is ${person.age} years old`);
// }
// dustructursObject(person)


// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

// function sum(...numbers) {
//   let total = 0;
//   let i = 0;

//   while (i < numbers.length) {
//     total += numbers[i];
//     i++;
//   }

//   return total;
// }
// console.log(sum(1, 2, 3, 4, 5)); 

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”
// function successMessage(){
//     return new Promise((resolve) =>{
//         setTimeout(() => {
//         resolve("succes");
//         }, 3000);
//     })
// }
// successMessage().then((message)=> {
//     console.log(message);
// })

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

// function objectKeys(obj) {
//   return Object.keys(obj);
// }
// const person = { name: "John", age: 30 };
// console.log(objectKeys(person));

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

// function splitWords(string) {
//   return string.split(" ");
// }
// console.log(splitWords("The quick brown fox"));


// 1. What is the difference between forEach and for...of? When would you use each?

// foreach is an array method that run a callback function for each element
//  while forof is a loop statement that iterates over any  object

// Use forEach when: You are iterating over an array from start to finish, want a concise callback style,
//  and do not need break or continue, or sequential await.
// Use forof when: You need to exit early (break) or skip items (continue), use await inside the loop, 
// or iterate over non-array iterables like strings, Map, or Set


// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples

// Hoisting means JavaScript moves variable and function declarations to the top of their scope during compilation before code runs.
// Temporal Dead Zone (TDZ) is the period from the start of a block/scope until a let or 
// const variable is actually declared and initialized—touching it during this zone throws a ReferenceError
// {
// console.log(x);
// //  undefined
// var x = 5;
// console.log(x);
// // 5
// }

// {
// //  let / const 
// console.log(y); 
// //  Cannot access 'y' before initialization
// let y = 10;     
// console.log(y);
//  // 10
// }

// 3. What are the main differences between == and ===?
// === (strict equality) checks both value and data type , 
// while == (loose equality) converts values to a common type before comparing them (type coercion)

// 4. Explain how try-catch works and why it is important in async operations.

// try block: Runs code that might make an error. 
// If no error occurs, execution finishes the try block and skips catch block 
// catch (error) block: Runs only if an error is accured inside try

// 5. What’s the difference between type conversion and coercion?
// Type conversion is an explicit change from one data type to another that you write in code,
// while type coercion is an implicit change performed automatically by JavaScript during an operation
