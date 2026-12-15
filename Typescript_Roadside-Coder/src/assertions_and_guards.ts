//Type Assertion
let value: unknown = "This is unknown value"
//Here the type of value is unknown so we can't use any string method
//directly
// let length = (value as string).length
let length = (<string>value).length

//Type Guard
function typeGuard(value: string | number): void {
    if (typeof value == 'string') {
        console.log(value.charAt(0))
    } else {
        console.log(value.toFixed(4))
    }
}
typeGuard('Hello')
typeGuard(2)

//Instance of type Guard
class Dog {
    bark() {
        console.log('Dog is barking')
    }
}
class Fish {
    swim() {
        console.log('Fish is swimming')
    }
}
function Dog_or_Fish(animal: Dog | Fish) {
    if (animal instanceof Dog) {
        animal.bark()
    } else {
        animal.swim()
    }
}
const dog = new Dog()
Dog_or_Fish(dog)
