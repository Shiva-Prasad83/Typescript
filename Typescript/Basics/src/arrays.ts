//How can we use arrays in types of interfaces. Let's say, a User interface has 
//multiple address, how to store them, In array of address? Let's see
interface Address {
    city: string,
    pincode: number,
    type: string
}

interface User {
    name: string;
    age: number,
    addresses: Address[]// This is how we use arrays for defining complex types
}

let user: User = {
    name: "Shiva",
    age: 23,
    addresses: [
        {
            city: "Hyderabad",
            pincode: 501506,
            type: 'Permanent'
        }
    ]
}
type User2 = {
    name: string,
    age: number
}
function userAgeGreaterThan18(users: User2[]): User2[] {
    const majors = users.filter((user) => user.age > 18)
    return majors;
}
let users2: User2[] = [
    {
        name: "Shiva",
        age: 23
    },
    {
        name: 'Ricky',
        age: 17
    }, {
        name: 'Karthik',
        age: 28
    }, {
        name: 'Naresh',
        age: 17
    }
]
console.log(userAgeGreaterThan18(users2));

// function getMax(nums: number[]) {
//     if (nums.length == 0) {
//         return []
//     }
//     let max = -10000
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] > max) {
//             max = nums[i]
//         }
//     }
//     return max
// }

// const numbers = [1, 2, 4, 0, 9, 6, 10]
// console.log(getMax(numbers)) // 10
