const enum HttpStatus {
    OK = 200,
    BadRequest = 400,
    Unauthorized = 401,
    NotFound = 404
}
function handleResponse(status: HttpStatus): void {
    console.log(status)
}
handleResponse(404)