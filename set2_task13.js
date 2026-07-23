const prompt = require("prompt-sync")();

let name = prompt("Enter Name: ");
let age = Number(prompt("Enter Age: "));
let disease = prompt("Enter Disease: ");

console.log(`
==============================
      PATIENT SUMMARY
==============================
Name     : ${name}
Age      : ${age}
Disease  : ${disease}
==============================
`);