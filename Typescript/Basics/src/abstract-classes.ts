abstract class User {
    name: string;
    //default implementation of age possible with abstract classes.
    age = 21;
    constructor(name: string) {
        this.name = name
    }
    abstract greet(): string
    hello() {
        console.log("This is default implementation of a function possible with abstract classes")
    }
}
// implements means each and every thing which is present in the abstract classes or in interface 
// should be present in the implemented class

class User1 implements User {
    name: string
    age = 23
    constructor(name: string) {
        this.name = name
    }
    greet = () => "Hello " + this.name
    hello() {
        console.log("Hello")
    }
}
const user = new User1("Shiva")
console.log(user.greet())
console.log(user.age)
user.hello()


class User2 extends User {
    constructor(name: string) {
        super(name)
    }
    greet() {
        return "Hello " + this.name
    }
}
const user2 = new User2("Shiva")
console.log(user2.greet())
console.log(user.age)
user2.hello()