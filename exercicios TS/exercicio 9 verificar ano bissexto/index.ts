// verificar se um ano é bissexto ou não

function verificarBissexto(ano: number): boolean {
    //transforma ano em um array de string para descobrir os ultimos 2 digitos
    const anoString: Array<string> = String(ano).split('')

    //verifica esses 2 digitos finais pelo o indice ex: ['4','0','0'] true, ['4','0','1'] false
    if (anoString[anoString.length - 1] === '0' && anoString[anoString.length - 2] === '0') {
        if (ano % 400 === 0) {
            return true
        }
        return false
    }
    if (ano % 4 === 0) {
        return true
    }
    return false
}

console.log(verificarBissexto(2026))