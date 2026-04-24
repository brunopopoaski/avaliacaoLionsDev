const listaParaSomar = [10, 20, 30, 40, 50]
let soma = 0

//função para somar qualquer lista
function somaDaLista(listaDeNumeros){
    for (let i = 0; i < listaDeNumeros.length; i++){
        soma += listaDeNumeros[i]
    }
    return mediaDaLista(soma, listaDeNumeros.length)
}

//funcao para calcular a media do total da soma pela quantidade de numeros do array = media
function mediaDaLista (somaDosValores, quantidadeDeNumerosLista){
    const media = somaDosValores / quantidadeDeNumerosLista
    return media
}

console.log(`A média de todos os valores dessa lista - ${listaParaSomar} é:\n\nR: ${somaDaLista(listaParaSomar)}`);