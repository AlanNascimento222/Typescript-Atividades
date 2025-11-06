/// fazer verificação de idade para votar


// type Pessoa para poder votar
export type Pessoa = {
    nome: string;
    idade: number;
}

export const pessoa1: Pessoa = {
    nome: "joão",
    idade: 15
}

// validar voto
function validarVoto(user: Pessoa): string {
    if (user.idade < 16) {
        return `não pode votar`
    } else if (user.idade >= 16) {
        return `pode votar`
    }
    return `não sei`
}

//console para validar o voto
console.error(pessoa1.nome + ` ${validarVoto(pessoa1)}`)