//* Given an HTML file with <button id="myBtn"> and <p id="output">, write TypeScript that selects both elements with correct types and updates the paragraph's textContent on click. Handle the null case with an if check instead of a type assertion.
// const output = document.getElementById("output") as HTMLParagraphElement;
// document.getElementById("myBtn")?.addEventListener("click", (e: MouseEvent) => {
//     if (output != null) {
//         output.textContent = "Hello"
//     }
// })
// const output = document.getElementById("output");
// const myBtn = document.getElementById("myBtn");
// if (output != null && myBtn != null) {
//     myBtn.addEventListener("click", () => {
//         output.textContent = "Hello World"
//     })
// }
const output = document.getElementById("output");
const myBtn = document.getElementById("myBtn");
if (output == null) {
    throw new Error("Required element not found");
}
myBtn?.addEventListener("click", () => {
    output.textContent = "Hello World";
});
export {};
//# sourceMappingURL=app.js.map