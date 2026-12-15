//Interfaces can also be extended
interface Animal {
    name: string;
}
interface Dog extends Animal {
    breed: string;
}
const dog: Dog = {
    name: 'Charlie777',
    breed: 'Labrodor Retriver'
}

interface User {
    name: string;
    age: number;
    email?: string;//optional
    readonly id: number
}
const user: User = {
    name: 'Shiva',
    age: 23,
    id: 22
}
//user.id=25 it is not right since it is read only property

//Interface with methods
interface Product {
    name: string,
    price: number,
    getPrice(price: number): number;
}
const laptop: Product = {
    name: 'DELL Inspiron 5570',
    price: 62000,
    getPrice(price) {
        return price + 1000
    }
}
