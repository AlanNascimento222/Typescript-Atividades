// fazer o fatorial de algum numero

function fatorial (num: number): number {
    for(let i = num; i > 1; i--){
        num = num * (i - 1)
    }
    return num
}

console.log(fatorial(10))