let output = "";

// Variables
let userName = "Lokesh";
let userAge = 22;

output += `<p><b>Name:</b> ${userName}</p>`;
output += `<p><b>Age:</b> ${userAge}</p>`;

// Different variable types
var a = 10;   
let b = 20;   
const c = 30;

output += `<p><b>Values:</b> a=${a}, b=${b}, c=${c}</p>`;

// Data Types
let isStudent = true;  
let x = null;          
let y;                

output += `<p><b>Student:</b> ${isStudent}</p>`;
output += `<p><b>Null Value:</b> ${x}</p>`;
output += `<p><b>Undefined Value:</b> ${y}</p>`;

// Functions
function greet() {
    return "Hello user";
}
output += `<p><b>Greet:</b> ${greet()}</p>`;

function greetUser(name) {
    return "Hello " + name;
}
output += `<p><b>Personal Greet:</b> ${greetUser(userName)}</p>`;

function add(num1, num2) {
    return num1 + num2;
}

let result = add(5, 3);
output += `<p><b>Sum:</b> ${result}</p>`;

// Show on browser
document.getElementById("output").innerHTML = output;