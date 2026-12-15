// function greet(name: string) {
//     console.log("Hello " + name)
// }
// let num: number | string = 1;
// num = "Shiva";
// greet(num)
//console.log(num)

// function value1(): number {
//     return 20
// }
// function value2(): number {
//     return 50
// }

// function sum() {
//     let result = value1() + value2()
//     console.log(result)
// }
// sum()

// function callFunction(delayFunc: () => void) {
//     setTimeout(delayFunc, 3000)
// }
// function delayedFunction() {
//     console.log("Running after 3sec")
// }
// callFunction(delayedFunction)

// function call_greet_after_1sec(fn: (a: string) => void) {
//     setTimeout(() => {
//         fn("Shiva")
//     }, 2000)
// }

// function greet(name: string) {
//     console.log("Good Morning " + name)
// }
// call_greet_after_1sec(greet)
// console.log("This is for testing")

// function greet(user: {
//     name: string,
//     age: number,
//     address: {
//         street: string
//     }
// }) {
//     console.log("Hello " + user.name)
// }
// const user = {
//     name: "Shiva",
//     age: 23,
//     address: {
//         street: "Ibrahimpatnam"
//     }
// }
// greet(user)

//Assignment 1
// interface User {
//     firstName: string,
//     lastName: string,
//     age: number
// }
// function isMajor(user: User) {
//     if (user.age > 18) {
//         console.log("Major")
//     } else {
//         console.log("Minor")
//     }
// }
// let person: User = {
//     firstName: "Shiva",
//     lastName: "Chenchala",
//     age: 23
// }
// isMajor(person)

// Interfaces
interface Address {
    street: string,
    city: string,
    pincode: number
}
interface User {
    name: string;
    age: number;
    //address property is repeating in both
    // User and Office interfaces, so let's 
    //create address interface seperately and use it here
    // address: {
    //     street: string;
    //     city: string;
    //     pincode: number
    // }
    // ? means optional property in interfaces
    address?: Address
}
//Using interface inside another interface
interface Office {
    name: string;
    address: Address
    // address: {
    //     street: string;
    //     city: string;
    //     pincode: number
    // }
}
function canVote(user: User): boolean {
    return user.age >= 18
}
const user: User = {
    name: 'Shiva',
    age: 23,
    address: {
        street: "Ibrahimpatnam",
        city: "Hyderabad",
        pincode: 501506
    }
}
const user2: User = {
    name: 'Prasad',
    age: 16
}
console.log(canVote(user))
console.log(canVote(user2))