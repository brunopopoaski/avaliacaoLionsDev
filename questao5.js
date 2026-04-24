const palavraCorretaA = 'LionsDev'
const palavraCorretaB = 'veDsnoiL'

//Essa funcao usa da recursividade para receber uma palavra e inverter a ordem das letras dela, iniciando o FOR do final da palavra até a primeira letra
function invertendoPalavra(palavraParaInverter){
    let palavraInversa = ''
    for (let i = palavraParaInverter.length -1; i >= 0; i--){
        palavraInversa += palavraParaInverter[i]
    }
    return palavraInversa
}

console.log(`A palavra ${palavraCorretaA} invertendo fica ${invertendoPalavra(palavraCorretaA)}`);
console.log(`A palavra ${palavraCorretaB} invertendo fica ${invertendoPalavra(palavraCorretaB)}`);