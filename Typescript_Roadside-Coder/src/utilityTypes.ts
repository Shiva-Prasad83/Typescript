interface Todo {
    title: string,
    description: string,
    completed: boolean,
    createdAt: Date
}
//Partial Utility Type is used 
// to make all fields in a interface as optional
type PartialTodo = Partial<Todo>
const todo1: PartialTodo = {
    completed: false
}
console.log(todo1)

//Required is used to make all fields as required fields
type RequiredTodo = Required<Todo>
const todo2: RequiredTodo = {
    title: 'My First Todo',
    description: 'Hey this is my first todo',
    completed: false,
    createdAt: new Date()
}

type ReadOnlyTodo = Readonly<Todo>
const todo3: ReadOnlyTodo = {
    title: 'My First Todo',
    description: 'Hey this is my first todo',
    completed: false,
    createdAt: new Date()
}
//todo3.completed=true

//Pick
//When we want to create a new type by picking 
// some properties from the existing interface
//Then we can Pick Utility Type
type Book = Pick<Todo, "title" | "description">
const book: Book = {
    title: "Chess",
    description: 'Learn Chess from GM'
}
console.log(book)

//Omit
//This type will be used when we want to create a type by ignoring
//some properties in a interface
type Song = Omit<Todo, 'description'>
const song: Song = {
    title: 'Arambamele',
    completed: true,
    createdAt: new Date()
}
console.log(song)

//Record Type is used when want to merge two types and 
//create new type with previous two types as key, value pairs
type AddressFormat = {
    village: string;
    mandal: string;
    landmark: string;
}
type Place = "Home" & "Office" & "Others"
type Address = Record<Place, AddressFormat>
const address: Address = {
    Home: {
        village: 'hi',
        mandal: 'hello',
        landmark: 'bye'
    }
}
console.log(address)


//Return Type
function createUser() {
    return {
        name: "Shiva",
        age: 23,
        address: {
            village: "GM Guda",
            mandal: "Yacharam",
            dist: "Ranga Reddy"
        }
    }
}
type User = ReturnType<typeof createUser>
