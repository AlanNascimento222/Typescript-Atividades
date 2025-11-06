//par ou impar

function parOuImpar(num: number): string {
    if (num % 2 == 0) {
        return "par"
    }
    return "impar"
}

console.log(parOuImpar(2))