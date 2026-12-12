let studentData = {
    name : "Ada",
    age : 20,
    department : "Frontend Development",
    isEnrolled: true
};
console.log(student.name);
console.log(student.age);
console.log(student.department);

//access with [**]
console.log(student["name"]);
console.log(student["age"]);
console.log(student["course"]);
console.log(student["isEnrolled"]);

//naming convention in javascript
// 1. Use camelCase or snake_case property names (variable nmaes) and function. For example: first, lastName,
calculateTotal
// 2. Use PascalCase for class names, for example:Person, Car, Student.
//3 . Use UPPERCASE for const for example:Max_VALUE, PI, 
// API_PI.
//4. Avoid using specia characters or spaces in names. Stick to letters, numbers, and underscores.
//5. Be descriptive and meanifull with your names to improve code readability









let phone = {
    brand: "Samsung",
    model:  "GALAXY SS22",
    price:  350000,
};


//add a new property
phone.color = "Phantom black";
console.log(phone.color);

// Ubdate an existing property
phone.price = 320000;
console.log(phone.price);

//delete a property
delete phone.model;
console.log(phone.model);

console.log(phone);

//object destructuring
let  employee = {
    name:  "BEN HIOPE",
    role:  "Frontend developer",
    salary: 450000,
    city: "Lagos",
};
    





//Without is a long way (long way)
let name1 = employee.name;
let role1 = employee.role;
let salary1 = employee.salary;
let city1 = employee.city;
console.log(name1);
console.log(role1);
console.log(salary1);
console.log(city1);



const {name, role, salary, city,} = employee;
const { name : fullName, role : jobRole} = employee;

console.log(fullname);
console.log(jobRole)
console.log(name);
console.log(role);
console.log(salary);
console.log(city);



