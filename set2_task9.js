let patients = [
    { name: "Rahul", age: 25 },
    { name: "Priya", age: 30 },
    { name: "Amit", age: 17 },
    { name: "Sneha", age: 45 }
];

console.log("Removed Patient:");
console.log(patients.pop());

patients.sort(function(a, b) {
    return a.age - b.age;
});

console.log("\nSorted Patient List\n");

for (let patient of patients) {
    console.log(patient.name + " - " + patient.age + " years");
}