// Object literal 1
const person = {
  name: "Ana",
  age: 20
};

// Object literal 2
const school = {
  course: "Information Technology",
  yearLevel: 2
};

// Spread operator: combine both objects into a new one
const studentProfile = { ...person, ...school };
console.log(studentProfile);

// Destructured object 1
const { name, age } = person;
console.log(`${name} is ${age} years old.`);

// Destructured object 2
const { course, yearLevel } = school;
console.log(`Course: ${course}, Year: ${yearLevel}`);