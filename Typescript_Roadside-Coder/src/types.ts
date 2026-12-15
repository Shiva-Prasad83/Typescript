//Types are very similar to interfaces but
//types let us do unions and intersections
type ID = string | number
const userId: ID = 'Shiva102'
const productId: ID = 1001

//Union
type Status = 'pending' | 'approved' | 'rejected'
let status: Status = 'approved'

type SucessfulResponse = {
    status: 'success',
    data: any
}
type ErrorResponse = {
    status: 'error',
    message: string
}
type ApiResponse = SucessfulResponse | ErrorResponse
const apiResponse: ApiResponse = {
    status: 'success',
    data: [{ id: 1, name: "Shiva" }]
}
console.log(apiResponse)

//Intersection
interface Colorful {
    color: string
}
interface Circle {
    radius: number
}
type ColorfulCircle = Colorful & Circle
let circle = {
    color: 'red',
    radius: 2.5,
    diameter: 5
}
const anotherCircle: Circle = circle;
console.log(anotherCircle)

