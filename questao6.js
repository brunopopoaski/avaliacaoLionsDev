const listaDeNumerosParaSomar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]


//Essa função conta quais numeros sao pares utilizando o operador modulo (%) e cada vez que o numero for par, incrementa na variavel contagemDeNumerosPares
function somaNumerosPares(listaParaSomar) {
    let restoDaDivisao = 0
    let somaDosNumerosPares = 0

    for (let i = 0; i < listaParaSomar.length; i++) {
        restoDaDivisao = listaParaSomar[i] % 2
        if (restoDaDivisao === 0) {
            somaDosNumerosPares += listaParaSomar[i]
        }
    }
    return somaDosNumerosPares
}


console.log(`Utilizando a lista - ${listaDeNumerosParaSomar} o sistema somou os numeros pares e o total da soma foi de: ${somaNumerosPares(listaDeNumerosParaSomar)}`)