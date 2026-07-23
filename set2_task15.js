const prompt = require("prompt-sync")();

let age1 = Number(prompt("Enter Age of Patient 1: "));
let age2 = Number(prompt("Enter Age of Patient 2: "));
let age3 = Number(prompt("Enter Age of Patient 3: "));

let oldest = Math.max(age1, age2, age3);

console.log("\n------ Result ------");
console.log("Patient 1 Age :", age1);
console.log("Patient 2 Age :", age2);
console.log("Patient 3 Age :", age3);
console.log("Highest Age   :", oldest);