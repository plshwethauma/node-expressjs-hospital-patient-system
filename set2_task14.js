const prompt = require("prompt-sync")();

let patient = prompt("Enter Patient Name: ");

let appointmentDate = new Date();

console.log("\nAppointment Details");
console.log("-------------------");
console.log("Patient :", patient);
console.log("Date    :", appointmentDate.toDateString());
console.log("Time    :", appointmentDate.toLocaleTimeString());