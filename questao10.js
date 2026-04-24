const listaDeNumeros = [27, 33, 12, 4, 7]
let maiorNumero = listaDeNumeros[0]
let menorNumero = listaDeNumeros[0]

function encontrarMaiorNumero(listaVerificacaoMaior) {
    listaVerificacaoMaior.forEach(element => {
        if (element >= maiorNumero) {
            maiorNumero = element
        }
    });
    return maiorNumero
}

function encontrarMenorNumero(listaVerificacaoMenor) {
    listaVerificacaoMenor.forEach(element => {
        if (element <= menorNumero) {
            menorNumero = element
        }
    });
    return menorNumero
}

function diferencaEntreMaiorEMenor(maior, menor) {
    const diferenca = maior - menor
    return diferenca
}

console.log(`Dado a lista ${listaDeNumeros}.\nO maior numero encontrado nela foi ${encontrarMaiorNumero(listaDeNumeros)}.\nO menor numero encontrado nela foi ${encontrarMenorNumero(listaDeNumeros)}.\nA diferença entre os dois é de ${diferencaEntreMaiorEMenor(maiorNumero,menorNumero)}`);