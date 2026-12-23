console.log("Campus Canteen Application Started!");
//variables and scope
console.log("----- VARIABLES -----");
//var-used to declare variables
var studentName = "Tanuja";
console.log("Var:", studentName);
//let-it is used when a variables's value needs to change
let age = 18;
console.log("Let:", age);
//const-used when a variables should not be reassigned
const college = " RGUKT Nuzvid";
console.log("Const:", college);
//global scope
let course = "Computer Science";
function showCourse() {
    console.log("Global Scope:", course);
}
showCourse();
// function scope
function showFunctionScope() {
    var marks = 85;
    console.log("Function Scope:", marks);
}
showFunctionScope();
//block scope
{
    let subject = "JavaScript";
    const topic = "Variables";

    console.log("Block Scope:", subject);
    console.log("Block Topic:", topic);
}
//lexical scope
function outerFunction() {
    let message = "Welcome to JavaScript";

    function innerFunction() {
        console.log("Lexical Scope:", message);
    }

    innerFunction();
}
outerFunction();
// javascript functions

function showFunctionExamples() {
    let result = "";
    // 1. FUNCTION DECLARATION
    function greet() {
        return "Hello, Welcome to Campus Canteen!";
    }
    result += "Function Declaration: " + greet() + "<br>";
    // 2. FUNCTION EXPRESSION
    const add = function(a, b) {
        return a + b;
    };
    result += "Function Expression: 13 + 40 = " + add(13, 40) + "<br>";
    // 3. ARROW FUNCTION
    const multiply = (a, b) => a * b;

    result += "Arrow Function: 15 × 4 = " + multiply(15, 4) + "<br>";
    // 4. ANONYMOUS FUNCTION
    const message = function() {
        return "This is an anonymous function.";
    };
    result += "Anonymous Function: " + message() + "<br>";
    // 5. IIFE
    const iifeResult = (function() {
        return "IIFE executed successfully!";
    })();
    result += "IIFE: " + iifeResult;
    document.getElementById("functionOutput").innerHTML = result;
}