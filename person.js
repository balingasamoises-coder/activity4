// Class 1: parent class
class Person {
  // Constructor 1
  constructor(name) {
    this.name = name;
  }

  introduce() {
    console.log(`Hi, I am ${this.name}.`);
  }
}

// Class 2: inherits from Person
class Student extends Person {
  // Constructor 2
  constructor(name, course) {
    super(name);
    this.course = course;
  }

  study() {
    console.log(`${this.name} is studying ${this.course}.`);
  }
}

// Class 3: inherits from Person
class Teacher extends Person {
  // Constructor 3
  constructor(name, subject) {
    super(name);
    this.subject = subject;
  }

  teach() {
    console.log(`${this.name} is teaching ${this.subject}.`);
  }
}

// 2 object instances
const student = new Student("Ana", "Information Technology");
const teacher = new Teacher("Mr. Cruz", "Programming");

student.introduce();
student.study();

teacher.introduce();
teacher.teach();