//A generic allows us to write reusable code that works with different data types without losing type safety.
//The problem with this code is that even if we pass
//different types of values to the function it returns the value:any of type any
//This problem can be solved using Generics
//Hover on output1 and out1 variable, you can see the difference
function return_same_value(arg: any) {
    return arg
}

let output1 = return_same_value("String")//hover on output1 variable and check it's type
let output2 = return_same_value(3)
function returnSameArg<T>(arg: T) {
    return arg
}
let out1 = returnSameArg("Hello")
let out2 = returnSameArg(3)
console.log(typeof out1, typeof out2)

//Generics with arrays
function getFirstValue<T>(arr: T[]): T | undefined {
    return arr[0]
}
let firstEle = getFirstValue([1, 2, 3])
let firstStringValue = getFirstValue(["Hi", "Hello"]);
console.log(firstEle)
console.log(firstStringValue)


//Generics with Interfaces
//Here we have to define complex type apiResponse objects, 
// where data can be either User or Product

interface ApiResponse<T> {
    status: number;
    message: string;
    data: T
}
interface User {
    name: string;
    age: number
}
interface Product {
    productName: string;
    price: number
}

const userApiResponse: ApiResponse<User> = {
    status: 200,
    message: 'success',
    data: {
        name: 'Shiva',
        age: 23
    }
}
console.log(userApiResponse)

//Another Example
interface Person<N, A> {
    name: N,
    age: A
}
const person: Person<string, number> = {
    name: 'Shiva',
    age: 23
}
console.log(person)

//Generic with Classes in Ts
class GenericExample<T> {
    private todos: T[] = []
    setTodo(todo: any): void {
        this.todos.push(todo)
    }
    getAllTodos(): T[] {
        return this.todos
    }
}
const obj1 = new GenericExample<string>
obj1.setTodo("Complete Typescript Now");
console.log(obj1.getAllTodos())
