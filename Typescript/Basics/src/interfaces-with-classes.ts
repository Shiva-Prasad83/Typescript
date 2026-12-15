/*
Difference between Types and Interfaces
Mainly interfaces and types are used to give define a type
for a complex object type.

-> Mainly interfaces can be implemented by classes and types cannot be implemented by classes
-> types have some features like union and intersection. We can combine Two or more types or interfaces to define a type.
 */
interface People {
    name: string;
    age: number;
    greet(): string;
    greet2: () => string;
}
//Another way of using interfaces with classes
class Person implements People {
    // name: string;
    // age: number;
    // constructor(name: string, age: number) {
    //     this.name = name;
    //     this.age = age;
    // }
    constructor(
        public name: string,
        public age: number) { }
    greet() {
        return 'Hello ' + this.name
    }
    greet2() {
        return 'Hi'
    }
}

const person1 = new Person('Shiva', 23)
console.log(person1.greet())
console.log(person1.greet2())

// One way of using interfaces with normal objects
// const person: People = {
//     name: "Shiva",
//     age: 21,
//     greet() {
//         return `Welcome ${this.name}`
//     },
//     greet2: () => {
//         return "Hello How are You"
//     }
// }
// console.log(person)
interface Voters {
    name: string;
    city: string;
    age: number
}
function validVoters(voters: Voters[]) {
    let totalVoters = voters.filter((voter) => {
        return voter.age >= 18
    })
    return totalVoters;
}
const voters: Voters[] = [
    { name: 'Shiva', city: 'Hyd', age: 18 },
    { name: 'Shiva', city: 'Hyd', age: 23 }, { name: 'Shiva', city: 'Hyd', age: 14 },
    { name: 'Shiva', city: 'Hyd', age: 22 }]
console.log(validVoters(voters))