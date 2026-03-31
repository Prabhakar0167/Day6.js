//Functions in JavaScript

//1.Default Parameters
function adding(name = "Prabhakar") {
    console.log("Hello, " + name);
}
adding("Prabhakar");
adding();

//2.Return Statement
function add(a, b) {
    return a + b;
}
let sum = add(5, 10);
console.log(sum);

//Type of Functions

//1. Named Function
function add(a, b){
    return a + b;
}
let sum1 = add(10,20);
console.log(sum1);


//2. Anonymous Function
let add2 = function(a, b){
    return a + b;
}
let sum2 = add2(100,400);
console.log(sum2);

//Function Expression
let greet = function(){
    console.log("JavaScript is programming language");
};
greet();

//Arrow Function (ES6)
let multiply = (a, b) => {
    return a * b;
}
let product = multiply(5, 10);
console.log(product);

//Immediately Invoked Function Expression (IIFE)
let greeting = (function(){
    return function(name){
        const message = "Hello, " + name;
        return message;
    };
})();

//Callback Functions
function fetchData(callback) {
    setTimeout(function() {
        const data = "Data fetched ";
        callback(data);
    }, 2000);
}
fetchData(function(result) {
    console.log(result);
});

//Constructor Function
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let p1 = new Person("Prabhakar", 23);
let p2 = new Person("John", 25);
let p3 = new Person("Alice", 28);
console.log(p1.name + " is " + p1.age + " years old.");
console.log(p2.name + " is " + p2.age + " years old.");
console.log(p3.name + " is " + p3.age + " years old.");

//Async Function
async function fetchDataAsync() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data fetched asynchronously");
        }, 2000);
    });
}
fetchDataAsync().then(result => {
    console.log(result);
});

//Generator Function
function* countUpTo(n) {
    for (let i = 1; i <= n; i++) {
        yield i;
    }
}

let counter = countUpTo(5);

for (let value of counter) {
    console.log(value);
}

//Recursive Function
function factorial(n) {
    if (n === 1) {
        return 1; // base case
    }
    return n * factorial(n - 1);
}

console.log(factorial(7)); 

// Higher-Order Function
function greet1(name) {
    return "Hello " + name;
}

function processUserInput(callback) {
    let name = "Prabhakar";
    console.log(callback(name));
}

processUserInput(greet1);
//another example
function multiplier(factor) {
    return function(num) {
        return num * factor;
    };
}

let double = multiplier(2);
console.log(double(5));

//Nested Functions
function outerFunction() {
    console.log("This is outer function");

    function innerFunction() {
        console.log("This is inner function");
    }

    innerFunction(); // calling inner function
}

outerFunction();

//Default Parameter Function

function greeet(name = "Guest") {
    console.log("Hello, " + name);
}
greeet("Prabhakar");
greeet();

//Rest Parameter Function
function sum3(...nums) {
    let total = 0;

    for (let num of nums) {
        total += num;
    }

    return total;
}

console.log(sum3(10, 20, 30));
