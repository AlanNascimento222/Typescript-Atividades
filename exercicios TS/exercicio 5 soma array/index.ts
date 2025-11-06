// somando um array do zero

export const numeros: Array<number> = [1, 2, 3, 4]

// function para fazer a soma do array
function somaArray(lista: Array<number>): number {
    let somaTotal: number = lista[0]

    for (let i = 1; i < lista.length; i++) {
        somaTotal += lista[i]
    }

    return somaTotal
}

console.log(somaArray(numeros))

