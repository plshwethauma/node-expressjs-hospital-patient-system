let patients = [
    { name: "Rahul", age: 25 },
    { name: "Amit", age: 16 },
    { name: "Priya", age: 30 },
    { name: "Sneha", age: 15 }
];

console.log("Adult Patients:\n");

for (let i = 0; i < patients.length; i++) {

    if (patients[i].age < 18) {
        continue;
    }

    console.log("Name :", patients[i].name);
    console.log("Age  :", patients[i].age);
    console.log("----------------");
}