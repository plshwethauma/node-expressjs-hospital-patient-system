const prompt = require("prompt-sync")();

let patients = [
    { name: "Rahul", age: 25 },
    { name: "Priya", age: 30 },
    { name: "Amit", age: 17 }
];

let newName = prompt("Enter New Patient Name: ");
let newAge = Number(prompt("Enter Patient Age: "));

patients.push({
    name: newName,
    age: newAge
});

let oldest = patients[0];

for (let i = 1; i < patients.length; i++) {
    if (patients[i].age > oldest.age) {
        oldest = patients[i];
    }
}

console.log("\nPatient Added Successfully!\n");

console.log("Oldest Patient");
console.log("--------------");
console.log("Name :", oldest.name);
console.log("Age  :", oldest.age);