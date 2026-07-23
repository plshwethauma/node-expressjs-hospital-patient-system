const prompt = require("prompt-sync")();

function checkPatient(name, age) {

    if (age >= 18)
        return name + " is an Adult.";
    else
        return name + " is a Minor.";

}

let name = prompt("Enter Patient Name: ");
let age = Number(prompt("Enter Age: "));

let result = checkPatient(name, age);

console.log("\nResult");
console.log(result);