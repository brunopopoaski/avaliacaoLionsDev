const listaDeNumeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let contagemDeNumerosPares = 0

//Essa função conta quais numeros sao pares utilizando o operador modulo (%) e cada vez que o numero for par, incrementa na variavel contagemDeNumerosPares
function contarNumerosPares(listaVerificacao) {

    let restoDaDivisao = 0

    for (let i = 0; i < listaVerificacao.length; i++) {
        restoDaDivisao = listaVerificacao[i] % 2
        if (restoDaDivisao === 0) {
            contagemDeNumerosPares++
        }
    }
    return contagemDeNumerosPares
}

console.log(`A lista ${listaDeNumeros} contém ${contarNumerosPares(listaDeNumeros)} numeros pares`);