// Primitive Types
let age: number = 10;
let name: string = "Shiva";
let canVote: boolean = true;

//Arrays
let marks: number[] = [1, 2, 4, 7, 3, 6, 7]
let names: string[] = ['shiva', 'Hello']

//Tuples
let Person: [string, number] = ["Shiva", 23]

//Enum
enum Color {
    "Blue",
    Red,
    Green
}
let color = Color.Blue
console.log(color)

//Any Type (avoid this whenever possible)
let random: any = 10
random = "Shiva"

//unknown type
let gibrish: unknown = 50
gibrish = "Shiva"

//undefined and null
let empty: undefined = undefined
let nothing: null = null

//Return types for functions
function sum(): number {
    return 2 + 3
}
function printSum(): void {
    console.log(2 + 3)
}