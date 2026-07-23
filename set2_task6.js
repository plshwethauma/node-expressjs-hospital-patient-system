let patients = [
    { id: 101, name: "Rahul", age: 25, disease: "Fever" },
    { id: 102, name: "Priya", age: 30, disease: "Cold" },
    { id: 103, name: "Amit", age: 17, disease: "Asthma" },
    { id: 104, name: "Sneha", age: 45, disease: "Diabetes" }
];

console.log("------ Patient Records ------\n");

for (let i = 0; i < patients.length; i++) {
    console.log("Patient", i + 1);
    console.log("ID       :", patients[i].id);
    console.log("Name     :", patients[i].name);
    console.log("Age      :", patients[i].age);
    console.log("Disease  :", patients[i].disease);
    console.log("---------------------------");
}