// **************** Question 01 *****************


// let number = prompt('Write A Number Which You Want To Check Whether Its An Even Or Odd');
// // console.log(number);
// if(number % 2 === 0){
//     alert("It's An Even Number");
// }
// else{
//     alert("It's An Odd Number")
// }


// **************** Question 02 *****************

// let age = prompt('Write Your Age');
// // console.log(number);
// if(age >= 18){
//     alert("Eligible to vote");
// }
// else{
//     alert("Not eligible")
// }


// **************** Question 03 *****************

// for(let i = 1 ; i <= 10 ; i++){
//     console.log(i)
// }


// **************** Question 04 *****************

// for(let i = 1 ; i <= 20 ; i++){
//     if( i % 2 === 0){
//     console.log(i)
//     }
// }


// **************** Question 05 *****************

// let sentance = "This is Assignment Number 01";
// console.log(sentance.length);
// var reversed_Sentance = '';
// for( i = sentance.length-1; i >= 0 ; i--){
//     console.log(sentance[i]);
//     reversed_Sentance = reversed_Sentance + sentance[i]
// }
// console.log(reversed_Sentance);


// **************** Question 06 *****************

// function add_Number(a,b){
//     return(a+b);
// }
// console.log(add_Number(5,4));

// function add_Number(){
//     let num1 = +prompt('Write First Number');
//     let num2 = +prompt('Write Second Number');
//     console.log(num1+num2)
// }
// console.log(add_Number())


// **************** Question 07 *****************

// function factorial_Number(a) {
//     if (a < 0) {
//         console.log("Factorial is not defined for negative numbers")
//     }
//     else if (a === 0 || a === 1) {
//         return 1
//     }
//     else {
//         var factorial = 1;
//         for (i = a; i > 0; i--) {
//             factorial = i * factorial;
//             // console.log(factorial)
//         }
//         return (factorial)
//     }
// }

// console.log(factorial_Number(5))


// **************** Question 08 *****************

// var word = prompt('Write an string to check whether it is palindrome or not');

// let check_Word = ''
// for(i = word.length-1 ; i >= 0 ; i--){
//     check_Word = check_Word + word[i];
//     // console.log(check_Word)
//     // console.log(word)
// }
// if (check_Word === word){
//     alert('It is palindrome')
// }
// else{
//     alert('It is not palindrome')
// }


// **************** Question 09 *****************

// let student = {
//     name: 'Usama',
//     rollNo: 52, 
//     marks: 92, 
//     isPassed: true
// }


// **************** Question 10 *****************

// // using dot notation
// console.log(student.name)
// console.log(student.rollNo)
// console.log(student.marks)
// console.log(student.isPassed)

// // using bracket notation

// console.log(student['name'])
// console.log(student['rollNo'])
// console.log(student['marks'])
// console.log(student['isPassed'])


// **************** Question 11 *****************

// student.printName = function(){
//     return console.log(`Hello ${this.name}`)
// }
// student.printName()


// **************** Question 12 *****************

// let data = {
//     name : 'Usama',
//     age : 27,
//     email : 'usamak2124@gmail.com',
//     qualification : 'Graduated'
// }

// for(key in data){
//     document.writeln(`${key} : ${data[key]} <br />`)
// }


// **************** Question 13 *****************

// let fruits = ['apple', 'banana', 'mango'];
// console.log(fruits)


// **************** Question 14 *****************

// fruits.push('grapes')
// console.log(fruits)


// **************** Question 15 *****************

// fruits.pop();
// console.log(fruits)


// **************** Question 16 *****************

// console.log(fruits.includes('banana'))


// **************** Question 17 *****************

// let number = [1,2,3,4,5];

// let double_number = number.map(val => val*2)
// console.log(double_number);


// **************** Question 18 *****************

// let ages = [12,18,50,2,42,24,11,16,15];

// let old_ages = ages.filter(val => val >=18)
// console.log(old_ages)


// **************** Question 19 *****************

// let number = [4,8,9,12,18,50,2,42,24,11,16,15];

// let result = number.find(val => val > 10);
// console.log(result)


// **************** Question 20 *****************

// let names = ["Usama", "Artash", "Sabih", "Raza"]
// names.forEach(val => console.log(val))


// **************** Question 21 *****************

// const students = [
//   { name: "Ali", marks: 80 },
//   { name: "Zara", marks: 95 },
//   { name: "Umar", marks: 45 }
// ];

// let name_Arr = students.map(val => val.name);
// console.log(name_Arr);


// **************** Question 22 *****************

// let pass_Students = students.filter(val => (val.marks > 50));
// console.log(pass_Students)


// **************** Question 23 *****************

// let name_Zara = students.find(val => (val.name === 'Zara'))
// console.log(name_Zara)


// **************** Question 24 *****************

// students.forEach(val => {
//     console.log(`Name : ${val.name} & Marks : ${val.marks}`)
// })


// **************** Question 25 *****************

// let arr = [2, 4, 6, 8];
// square_Arr = arr.map(val => val*val);
// console.log(square_Arr)


// **************** Question 26 *****************

// let names = ["Ali", "Zara", "Umar", "Ahmed"];
// names.forEach(val => console.log(val))


// **************** Question 27 *****************

// let number = [12, 25, 17, 20, 16, 30];

// let another_Arr = number.filter(val=> val > 18);
// console.log(another_Arr)


// **************** Question 28 *****************

// let fruits = ["banana", "mango", "grapes", "apple"];
// console.log(fruits.includes('apple'))


// **************** Question 29 *****************

// let students = [
//   { name: "Ali", marks: 75 },
//   { name: "Zara", marks: 92 },
//   { name: "Umar", marks: 85 }
// ];

// console.log(students.find(val => val.marks > 90))


// **************** Question 30 *****************

// let num = [200, 150, 300, 100];
// console.log(num.reduce((a,b)=> a+b, 0));


// **************** Question 31 *****************

// let data = [
//   { id: 1, username: "ali123" },
//   { id: 2, username: "zara88" },
//   { id: 3, username: "umar_01" }
// ];

// let username_Arr = data.map(val => val.username);
// console.log(username_Arr);


// **************** Question 32 *****************

// let number = [1, 2, 3, 4, 5, 6];
// let odd_Number = number.filter( val => val%2 !== 0);
// console.log(odd_Number)


// **************** Question 33 *****************

// let string = 'Javascript';
// var count = 0;
// for(let i = 0 ; i < string.length ; i++){
//     if(string[i] === 'a' || string[i] ==='e' || string[i] === 'i' || string[i] === 'o' || string[i] === 'u'){
//         count++;
//     }
// }
// console.log(count)


// **************** Question 34 *****************

// let arr = [
//   { task: "Assignment", completed: true },
//   { task: "Homework", completed: false }
// ];

// arr.map(val =>{
//     var status = val.completed? "Completed" : 'Incomplete';
//     console.log(`Task: ${val.task} - Status: ${status}`) 
// })


// **************** Question 35 *****************

// let arr = [{id: 1, name:'Moiz'}, {id: 2, name:'Anas'}];
// let arr2 = arr.map(val => ({
//     ...val,
//     status : 'Active'
// }))
// console.log(arr2)







