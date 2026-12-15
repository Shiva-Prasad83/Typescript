//Basic Function with types
function add(a: number, b: number): void {
    console.log(a + b)
}
//Function with return type and optional ? parameter and default parameter
function sum(a: number, b?: number, c: number = 20): number {
    if (b) {
        return a + b
    }
    return a + 25
}
add(2, 3)
let result = sum(10, 65)
console.log(result)
let result2 = sum(25, 36, 58)
console.log(result2)

//Rest Parameter
function list_of_parameters(...numbers: number[]): number[] {
    return numbers
}
console.log(list_of_parameters(1, 5, 2, 88, 99))

//Arrow functions
const arrowFn = (param1: number, param2: number): string => {
    return `These are the parameters ${param1} ${param2}`
}
console.log(arrowFn(21, 29))