// data types
let name:  string = "Ryo";
console.log(`Hello, ${name}!`);

let age: number = 23;
console.log(`I am ${age} years old.`);

let isStudent: boolean = true;
console.log(`Am I a student? ${isStudent}`);

let notDefined: undefined = undefined;
console.log(notDefined);

let nothing: null = null;
console.log(nothing);

// any type(is this useless on typescript?)
let anything: any = "I can be anything!";
console.log(anything);
anything = 42;
console.log(anything);
anything = { key: "value" };
console.log(anything);

//array of strings
let hobbies: string[] = ["reading", "traveling", "coding"];
console.log(`My hobbies are: ${hobbies.join(", ")}`);

// Define an interface for a person
interface Person {
    name: string;
    age: number;
    isStudent: boolean;
}

// Create an object that adheres to the Person interface
let person: Person = {
    name: "Ryo",
    age: 23,
    isStudent: true
};

console.log(`Person Info: Name - ${person.name}, Age - ${person.age}, Is Student - ${person.isStudent}`);   


