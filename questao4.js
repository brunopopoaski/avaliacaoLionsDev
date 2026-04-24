const listaDeVogais = ['a', 'e', 'i', 'o', 'u']
const palavraVerificada = 'Bruno'
let contagemDeVogais = 0

//essa funcao faz uma busca na palavraVerificada letra a letra se ela esta presento no array listaDeVogais (utilizando o metodo toLowerCase() para garantir que todas as letras estao LowerCase como no array listaDeVogais, se for uma vogal incrementa na contagemDeVogais)
function encontrarQuantasVogais(palavra) {
    const palavraMinuscula = palavra.toLowerCase()
    for (let i = 0; i < palavraMinuscula.length; i++) {
        if (listaDeVogais.includes(palavraMinuscula[i])) {
            contagemDeVogais++
        }
    }
    return contagemDeVogais
}

console.log(`A palavra ${palavraVerificada} tem um total de ${encontrarQuantasVogais(palavraVerificada)} vogais`);
