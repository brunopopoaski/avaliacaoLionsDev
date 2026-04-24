const listaDeNumeros = [27, 33, 12, 4, 7]
let maiorNumero = listaDeNumeros[0]

//essa funcao utiliza o forEach para encontrar o maior numero, utilizando a lógica que iniciando a verificação pelo primeiro, todo numero maior que aparecer após será atualizado na variavel maiorNumero e assim até a lista acabar
function encontrarMaiorNumero(listaVerificacao) {
    listaVerificacao.forEach(element => {
        if (element >= maiorNumero) {
            maiorNumero = element
        }
    });
    return maiorNumero
}

console.log(`Dado a lista ${listaDeNumeros}. O maior numero encontrado nela foi ${encontrarMaiorNumero(listaDeNumeros)}.`);