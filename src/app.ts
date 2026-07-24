//* Write a function calculate(a: number, b: number, operation: "add" | "subtract" | "multiply" | "divide"): number that performs the corresponding operation. Add a version using a rest parameter that sums any number of arguments. */

function calculate(a:number, b: number, operation: "add" | "subtract" | "multiply" | "divide") {
    switch (operation) {
        case "add":
            return a + b;
        case "subtract":
            return a - b; 
        case "multiply":
            return a * b;
        case "divide":
            if (b === 0) {
                throw new Error("Cannot divide to 0");
            }
            return a / b;
    }
}

const result = calculate(10, 5, "add");
console.log(result);

function sumAll(...nums: number[]) {
    return nums.reduce((total, n) => total + n, 0);
}

console.log(sumAll(1, 4, 6));
