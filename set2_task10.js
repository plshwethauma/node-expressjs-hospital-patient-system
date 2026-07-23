const prompt = require("prompt-sync")();

let patient = {
    id: prompt("Enter Patient ID: "),
    name: prompt("Enter Name: "),
    age: Number(prompt("Enter Age: ")),
    gender: prompt("Enter Gender: "),
    disease: prompt("Enter Disease: ")
};

console.log("\nPatient Details");
console.log("----------------");
console.log("ID       :", patient.id);
console.log("Name     :", patient.name);
console.log("Age      :", patient.age);
console.log("Gender   :", patient.gender);
console.log("Disease  :", patient.disease);