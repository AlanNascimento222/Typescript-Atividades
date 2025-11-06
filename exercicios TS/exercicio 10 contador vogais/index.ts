// conta todas as vogais minusculas de uma string

export const palavra: string = "ola, meu nome e ilhaAEIOU"

function contadorVogais(word: string): number {
    let totalVogal: number = 0

    for (let i = 0; i < word.length; i++) {
        if (word[i] === 'a' || word[i] === 'e' || word[i] === 'i' || word[i] === 'o' || word[i] === 'u') {
            totalVogal++
        }
    }
    return totalVogal
}

console.log(`o total de vogais é: ${contadorVogais(palavra)} vogais`)