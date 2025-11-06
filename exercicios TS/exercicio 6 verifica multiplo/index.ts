// verificar se numeros são multiplos um do outro

export const numeros: Array<number> = [4, 2]

function verificarMultiplo(lista: Array<number>): string {
    if (lista[0] % lista[1] == 0) {
        return `é multiplo sim`
    }
    return `não é multiplo não`
}

console.log(verificarMultiplo(numeros))