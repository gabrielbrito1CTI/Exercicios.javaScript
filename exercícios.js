//1045

let entrada = prompt("Digite os três valores separados por espaço:")

let valores = entrada.split(" ").map(Number)

valores.sort((a, b) => b - a)

let A = valores[0]
let B = valores[1]
let C = valores[2]

if (A >= B + C) {
    console.log("NAO FORMA TRIANGULO")
} else {

    if (A * A === B * B + C * C) {
        console.log("TRIANGULO RETANGULO")
    } else if (A * A > B * B + C * C) {
        console.log("TRIANGULO OBTUSANGULO")
    } else {
        console.log("TRIANGULO ACUTANGULO")
    }

    if (A === B && B === C) {
        console.log("TRIANGULO EQUILATERO")
    } else if (A === B || A === C || B === C) {
        console.log("TRIANGULO ISOSCELES")
    }
}



//1065

let pares = 0

for (let i = 1; i <= 5; i++) {
    let valor = parseInt(prompt("Digite o " + i + "º valor:"))

    if (valor % 2 === 0) {
        pares++
    }
}

console.log(pares + " valores pares")



//1067

let X = parseInt(prompt("Digite um valor inteiro (1 a 1000):"))

for (let i = 1; i <= X; i++) {
    if (i % 2 !== 0) {
        console.log(i)
    }
}