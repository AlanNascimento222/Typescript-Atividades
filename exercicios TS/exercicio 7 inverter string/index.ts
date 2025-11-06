// inteverter uma string de tras pra frente ex "typescript" return "tpircsepyt"

export const nomeNormal: string = "Alan"

function inverteNome (name: string): string {
    let nomeInvertido: string = ""
    for (let i = name.length - 1; i >= 0; i--){
        nomeInvertido += name[i]
    }  
    return nomeInvertido
}

console.log(inverteNome(nomeNormal))