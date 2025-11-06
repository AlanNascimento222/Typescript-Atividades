// maior de tres: retorna o maior numero dentre os 3

export const numeros: Array<number> = [10, -1, 3]

function maiorNumero(lista: Array<number>): number {
    let numero: number = numeros[0]
    for (let i = 0; i < lista.length; i++) {
        if (numero < lista[i]) {
            numero = lista[i]
        }
    }
    return numero
}

console.log(`o maior numero é ${maiorNumero(numeros)}`)