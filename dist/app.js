//union types
// * Write a function formatValue(value: string | number | boolean) that returns a formatted string based on type: uppercase for strings, two decimal places for numbers, "YES" or "NO" for booleans. Use typeof to narrow the type.
function formatValue(value) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else if (typeof value === "number") {
        return value.toFixed(2);
    }
    else {
        return value ? "yes" : "no";
    }
}
console.log(formatValue("hello"));
console.log(formatValue(true));
console.log(formatValue(2.3333));
export {};
//# sourceMappingURL=app.js.map