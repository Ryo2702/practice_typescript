# TypeScript Learning Plan

A 13-day curriculum covering core TypeScript concepts. Each day includes an explanation, a coding activity, and a short quiz.

## Setup

```
npm init -y
npm install typescript --save-dev
npx tsc --init
```

Create one file per day (`day1.ts`, `day2.ts`, etc.). Run files with:

```
npx tsc day1.ts && node day1.js
```

Or install `ts-node` for a faster loop:

```
npm install -g ts-node
ts-node day1.ts
```

Do the activity before the quiz. Answer the quiz without checking notes, then verify by testing in code.

## Progress

- [ ] Day 1 — Data Types
- [ ] Day 2 — Object Types
- [ ] Day 3 — Arrays
- [ ] Day 4 — Tuples
- [ ] Day 5 — Enums
- [ ] Day 6 — DOM Types
- [ ] Day 7 — Union Types
- [ ] Day 8 — Type Aliases and Interfaces
- [ ] Day 9 — Function Types
- [ ] Day 10 — unknown and never
- [ ] Day 11 — Error Types
- [ ] Day 12 — Classes and Interfaces
- [ ] Day 13 — TypeScript Configuration

---

## Day 1 — Data Types

### Concept
TypeScript's basic types are `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`, and `any`.

```ts
let name: string = "Claude";
let age: number = 25;
let isActive: boolean = true;
let big: bigint = 100n;
let nothing: null = null;
let notDefined: undefined = undefined;
let anything: any = "can be anything";
```

`any` disables type checking. Avoid it unless there is no alternative.

### Activity
In `day1.ts`, declare one variable for each of the seven basic types above with realistic values. Then assign a `number` to a `string`-typed variable and note the compiler error.

### Quiz
1. What error occurs when assigning `"hello"` to a variable typed `number`?
2. What is the difference between `null` and `undefined` in TypeScript?
3. Why is overusing `any` discouraged?
4. What type holds an integer beyond `Number.MAX_SAFE_INTEGER`?

---

## Day 2 — Object Types

### Concept
Object shapes can be described inline:

```ts
let user: { name: string; age: number; isAdmin: boolean } = {
  name: "Sam",
  age: 30,
  isAdmin: false,
};
```

Optional properties use `?`. Read-only properties use `readonly`.

```ts
let product: { title: string; price?: number; readonly id: number } = {
  title: "Book",
  id: 1,
};
```

### Activity
Define an object type `Car` with `brand` (string), `year` (number), an optional `color` (string), and a `readonly vin` (string). Create two `Car` objects, then attempt to reassign `vin` and observe the error.

### Quiz
1. What happens if an optional property is omitted when creating the object?
2. What error occurs when modifying a `readonly` property after creation?
3. How would you type a property that can be either `string` or `number`?

---

## Day 3 — Arrays

### Concept
Arrays are typed with `Type[]` or `Array<Type>`:

```ts
let scores: number[] = [90, 85, 100];
let names: Array<string> = ["Ann", "Ben"];
let mixed: (string | number)[] = ["Ann", 25];
```

### Activity
Create an array of movie titles (`string[]`) and a parallel array of ratings (`number[]`). Write a function that loops through both arrays and logs each title with its rating.

### Quiz
1. Is there a functional difference between `string[]` and `Array<string>`?
2. What error occurs when pushing a `number` into a `string[]` array?
3. How do you type an array restricted to the values `"small" | "medium" | "large"`?

---

## Day 4 — Tuples

### Concept
A tuple is a fixed-length array where each position has a specific type:

```ts
let point: [number, number] = [10, 20];
let entry: [string, number, boolean] = ["Sam", 25, true];
```

Named tuple labels improve readability:

```ts
let coordinate: [x: number, y: number] = [5, 15];
```

### Activity
Define a tuple type `Employee` as `[name: string, id: number, isManager: boolean]`. Create an array of three employees using this type. Write a function `printEmployee(emp: Employee)` that logs a formatted line for each.

### Quiz
1. What distinguishes a tuple from a regular array in TypeScript?
2. What error occurs when adding a fourth element to a three-element tuple?
3. Can tuple elements be optional? How is that written?

---

## Day 5 — Enums

### Concept
Enums define a set of named constants.

```ts
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
let move: Direction = Direction.Up; // 0

enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
}
```

Numeric enums auto-increment from 0 unless specified. String enums require explicit values.

### Activity
Create a string enum `OrderStatus` with values `Pending`, `Shipped`, `Delivered`, `Cancelled`. Write a function `getStatusMessage(status: OrderStatus): string` that returns a message per status using a `switch` statement.

### Quiz
1. What value does `Direction.Down` hold in the example above?
2. Why might a string enum be preferred over a numeric one?
3. What is a common alternative to enums in TypeScript, and why do some developers prefer it?

---

## Day 6 — DOM Types

### Concept
TypeScript includes built-in DOM types (`"lib": ["DOM"]` in `tsconfig.json`), such as `HTMLElement`, `HTMLInputElement`, `Event`, and `MouseEvent`.

```ts
const input = document.querySelector("input") as HTMLInputElement;
input.value = "Hello";

document.querySelector("button")?.addEventListener("click", (e: MouseEvent) => {
  console.log(e.clientX, e.clientY);
});
```

`document.querySelector` returns `Element | null`, so a type assertion or null check is usually required.

### Activity
Given an HTML file with `<button id="myBtn">` and `<p id="output">`, write TypeScript that selects both elements with correct types and updates the paragraph's `textContent` on click. Handle the `null` case with an `if` check instead of a type assertion.

### Quiz
1. Why does `document.querySelector()` return a type that includes `null`?
2. What is the difference between using `as HTMLInputElement` and an `if` type guard?
3. Name two DOM event types besides `MouseEvent`.

---

## Day 7 — Union Types

### Concept
A union type allows a value to be one of several types, using `|`.

```ts
let id: string | number;
id = "abc123";
id = 42;

function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}
```

### Activity
Write a function `formatValue(value: string | number | boolean)` that returns a formatted string based on type: uppercase for strings, two decimal places for numbers, `"YES"` or `"NO"` for booleans. Use `typeof` to narrow the type.

### Quiz
1. What is type narrowing, and why is it required with union types?
2. What error occurs when calling `.toUpperCase()` on a `string | number` variable without narrowing?
3. How does a union type (`|`) differ from an intersection type (`&`)?

---

## Day 8 — Type Aliases and Interfaces

### Concept
Both `type` and `interface` describe shapes, with some differences.

```ts
type User = {
  name: string;
  age: number;
};

interface Admin {
  name: string;
  permissions: string[];
}
```

`interface` supports declaration merging and can be extended with `extends`. `type` can represent unions, primitives, and tuples, which `interface` cannot.

```ts
interface Employee extends Admin {
  employeeId: number;
}

type ID = string | number;
```

### Activity
Create an `interface Book` with `title`, `author`, `pages`. Create a `type Ebook` using an intersection (`&`) that combines `Book`'s shape with an added `fileSizeMB: number`. Define a `type Format = "pdf" | "epub" | "mobi"` and use it in `Ebook`.

### Quiz
1. Name one thing `interface` can do that `type` cannot, and one thing `type` can do that `interface` cannot.
2. What happens when the same `interface` is declared twice with different properties?
3. When would `type` be preferable to `interface` in practice?

---

## Day 9 — Function Types

### Concept
Function parameters, return values, and full signatures can all be typed.

```ts
function add(a: number, b: number): number {
  return a + b;
}

const multiply: (a: number, b: number) => number = (a, b) => a * b;

function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Hello"}, ${name}!`;
}

function logAll(...nums: number[]): void {
  nums.forEach((n) => console.log(n));
}
```

### Activity
Write a function `calculate(a: number, b: number, operation: "add" | "subtract" | "multiply" | "divide"): number` that performs the corresponding operation. Add a version using a rest parameter that sums any number of arguments.

### Quiz
1. How is a function parameter marked optional, and what type does it gain implicitly?
2. What is the difference between a default parameter and an optional parameter?
3. What does a `void` return type mean, and when is it used?

---

## Day 10 — unknown and never

### Concept
`unknown` is a type-safe alternative to `any`; it must be narrowed before use. `never` represents a value that should not occur, such as the return type of a function that always throws.

```ts
let value: unknown = "hello";
if (typeof value === "string") {
  console.log(value.toUpperCase());
}

function throwError(msg: string): never {
  throw new Error(msg);
}
```

### Activity
Write a function `processInput(input: unknown)` that checks whether `input` is a `string`, `number`, or array, and handles each case accordingly. Write a second function that always throws, typed to return `never`.

### Quiz
1. Why is `unknown` considered safer than `any`?
2. What compiler error occurs when calling `.toUpperCase()` on an `unknown` value without narrowing?
3. Give an example of a function whose return type would be `never`.

---

## Day 11 — Error Types

### Concept
In strict mode, TypeScript types caught errors as `unknown`, requiring a narrowing check before accessing properties.

```ts
try {
  JSON.parse("{ invalid json");
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(error.message);
  } else {
    console.log("Unknown error", error);
  }
}
```

Custom error classes extend `Error`:

```ts
class ValidationError extends Error {
  constructor(message: string, public field: string) {
    super(message);
    this.name = "ValidationError";
  }
}
```

### Activity
Write a function `validateAge(age: number)` that throws a `ValidationError` if `age < 0`. Call it inside a `try/catch`. In the `catch` block, use `instanceof` to distinguish `ValidationError` (log `field`) from a generic `Error` (log `message`).

### Quiz
1. Why does TypeScript type caught errors as `unknown` rather than `any` in strict mode?
2. How is a caught value safely checked against the built-in `Error` class?
3. What additional property was added to `ValidationError`, and what is it used for?

---

## Day 12 — Classes and Interfaces

### Concept
Classes can implement interfaces to guarantee a specific shape.

```ts
interface Shape {
  area(): number;
  perimeter(): number;
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}
```

Access modifiers are `public` (default), `private`, and `protected`. Classes extend other classes with `extends` and call `super()`.

### Activity
Create an interface `Animal` with `name: string` and a method `makeSound(): string`. Create classes `Dog` and `Cat` that each `implements Animal`. Then create a base class `Pet` with a `protected name` property, and have `Dog` and `Cat` extend it, calling `super(name)` in their constructors.

### Quiz
1. What is the difference between `private` and `protected` access modifiers?
2. Why implement an interface explicitly rather than relying on structural typing alone?
3. What keyword calls a parent class's constructor from a child class?

---

## Day 13 — TypeScript Configuration

### Concept
`tsconfig.json` controls compiler behavior. Key options:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noImplicitAny": true,
    "lib": ["DOM", "ES2020"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

- `strict` enables all strict type-checking flags.
- `target` sets the compiled JavaScript version.
- `outDir` and `rootDir` separate compiled output from source files.

### Activity
Run `npx tsc --init`. Set `strict: true`, `rootDir` to `src`, and `outDir` to `dist`. Move a `.ts` file into `src/`, run `npx tsc`, and confirm the output appears in `dist/`. Then set `strict: false` and observe what type errors no longer occur.

### Quiz
1. Name at least two individual flags that `strict: true` enables.
2. What is the purpose of separating `rootDir` and `outDir`?
3. What does `skipLibCheck: true` do, and what is the trade-off?

---

## Final Project

Build a console-based contact list application that uses concepts from every day above:

- A `Contact` type or interface with `name`, `phone`, `email?`, and a `readonly id`.
- An `enum ContactType` with values such as `Personal`, `Work`, `Family`.
- An array of `Contact` objects.
- Functions with typed parameters and return values: `addContact`, `removeContact`, `findContact`.
- Custom error handling for invalid input, such as a duplicate ID.
- A `ContactManager` class that implements a `ContactManagerInterface` to encapsulate the logic.
- A `tsconfig.json` with `strict` mode enabled.