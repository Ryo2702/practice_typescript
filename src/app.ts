// * Define a tuple type Employee as [name: string, id: number, isManager: boolean]. Create an array of three employees using this type. Write a function printEmployee(emp: Employee) that logs a formatted line for each.


type Employee = [
    name: string,
    id: number,
    isManager: boolean
]

const employees: Employee[] = [
    ['Jake', 12, false],
    ['Charles', 22, true],
    ['King', 15, false],
];

function printEmployee(emp: Employee) {
    const [name, id, isManager] = emp;
    const role = isManager ? "Manager" : "Employee";
    console.log(`${id} - ${name} - ${role}`);
}

employees.forEach(printEmployee);
