class Person {
    private name: string;//accessed only in this classes
    protected email: string;//accessed in the classes and classes whichever extends this class
    public age: number;//can accessed anywhere
    constructor(name: string, email: string, age: number) {
        this.name = name
        this.email = email
        this.age = age
    }
    greet(message: string): string {
        return `${message} ${this.name}`
    }
    //Getter
    private getName(): string {
        return this.name
    }
    private setName(name: string): void {
        this.name = name
    }
}
class Employee {
    constructor(private id: number, protected name: string,
        public department: string) { }
    getDetails(): string {
        return `${this.name} works in ${this.department}`
    }
}
let shiva = new Employee(1, "Shiva Prasad", "Development")
console.log(shiva.getDetails())

//Inheritance in classes
class Manager extends Employee {
    constructor(id: number, name: string, department: string, private teamsize: number) {
        super(id, name, department)
    }
    getTeamSize(): number {
        return this.teamsize
    }
}
const manager = new Manager(23, 'Shiva Ch', 'Manager of Development Team', 26)
console.log(manager.getTeamSize())
console.log(manager.getDetails())//Accessing parents class method