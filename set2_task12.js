const prompt = require("prompt-sync")();

const checkPatient = (name, age) => {

    return (age >= 18)
        ? `${name} is an Adult.`
        : `${name} is a Minor.`;

};

let name = prompt("Enter Patient Name: ");
let age = Number(prompt("Enter Age: "));

console.log("\n" + checkPatient(name, age));