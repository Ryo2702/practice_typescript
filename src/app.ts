//object types
// let user: { name: string; age: number; isStudent: boolean } = {
//   name: "John",
//   age: 30,
//   isStudent: true
// };

// console.log(user.name);
// console.log(user.age);
// console.log(user.isStudent);
// let product: {
//     title: string;
//     price?: number;
//     readonly id: number; 
// } = {
//     title: "Laptop",
//     id: 12345
// }
// console.log(product.title);
// console.log(product.id);


//Activity 2
// let Car : {
//     brand: string;
//     year: number;
//     color?: string;
//     readonly vin: string;
// } = {
//     brand: "Toyota",
//     year: 2020,
//     vin: "1HGCM82633A123456"
// };

// type Car = {
//     brand: string;
//     year: number;
//     color?: string;
//     readonly vin: string;
// }

// const car1: Car = {
//     brand: "Honda",
//     year: 2021,
//     vin: "2HGCM82633A654321"
//     // color: "Red" // This will cause an error because 'color' is not defined in the type
// }
// const car2: Car = {
//     brand: "Ford",
//     year: 2019,
//     vin: "3HGCM82633A987654",
// }

// car1.vin = "newVin"; // This will cause an error because 'vin' is readonly
