function sum(a: number, b: () => number): number {
    let num2 = b()
    return a + num2
}
console.log(sum(10, () => 25))
