type personDetails = {
    name: string;
    age: number
}
type companyDetails = {
    salary: number;
    companyName: string
}
type Employee = personDetails & companyDetails;

const employee: Employee = {
    name: 'Shiva',
    age: 23,
    salary: 27000,
    companyName: "NIAT"
}

console.log(employee)

