const listaDeNumeros = [12, 40, 27, 12, 33, 33, 27, 12, 88, 95, 100]
const ListaDeNumerosSemRepetir = []
const listaDeNumerosRepetidos = []
let contagemQuantidadeNumero = 0

function separarListaDeNumeros(listaInicial) {
    for (let i = 0; i < listaInicial.length; i++) {
        if (ListaDeNumerosSemRepetir.includes(listaInicial[i])) {

        } else {
            ListaDeNumerosSemRepetir.push(listaInicial[i])
        }
    }
    return verificandoNumerosRepetidos(ListaDeNumerosSemRepetir)
}


function verificandoNumerosRepetidos(listaDeVerificacao) {
    listaDeVerificacao.forEach(element => {
        for (let i = 0; i < listaDeVerificacao.length; i++) {
            if (element === listaDeNumeros[i]) {
                contagemQuantidadeNumero++
            }
        }

        if (contagemQuantidadeNumero > 1) {
            listaDeNumerosRepetidos.push(element)
            contagemQuantidadeNumero = 0
        }
    });
    return listaDeNumerosRepetidos
}

console.log(`Os numeros que se repetem da lista ${listaDeNumeros} são o ${separarListaDeNumeros(listaDeNumeros)}`)