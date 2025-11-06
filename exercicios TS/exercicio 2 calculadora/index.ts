//variaveis de numeros
export let num1: number = 5
export let num2: number = 5

//chamadas da funcao
console.log(soma(num1, num2))
console.log(subtracao(num1, num2))
console.log(divisao(num1, num2))
console.log(multiplicacao(num1, num2))

//funçoes de operação da calculadora
function soma(numero1: number, numero2: number,): number {
    let soma: number = numero1 + numero2
    return soma
}

function subtracao(numero1: number, numero2: number,): number {
    let subtracao: number = numero1 - numero2
    return subtracao
}

function divisao(numero1: number, numero2: number,): number {
    let divisao: number = numero1 / numero2
    return divisao
}

function multiplicacao(numero1: number, numero2: number,): number {
    let multiplicacao: number = numero1 * numero2
    return multiplicacao
}
