const palavraTeste = "Paralelepipido"
let palavraSemRepeticao = ''
let letraTeste = ''
let contagemQuantidadeDeLetras = 0

function separarLetras(palavraInicial) {
    for (let i = 0; i < palavraInicial.length; i++) {
        if (palavraSemRepeticao.includes(palavraInicial[i].toLocaleLowerCase())) {

        } else {
            palavraSemRepeticao += palavraInicial[i].toLocaleLowerCase()
        }
    }
    contarRepeticaoDeLetras(palavraSemRepeticao)
}

function contarRepeticaoDeLetras(palavraVerificada) {
    for (let i = 0; i < palavraVerificada.length; i++) {
        letraTeste = palavraVerificada[i].toLocaleLowerCase()
        for (let i = 0; i < palavraTeste.length; i++) {
            if (letraTeste === palavraTeste[i].toLocaleLowerCase()) {
                contagemQuantidadeDeLetras++
            }
        }
        console.log(`A letra "${letraTeste}" aparece ${contagemQuantidadeDeLetras} vezes`);
        contagemQuantidadeDeLetras = 0
    }
}

console.log(`\nContando quantas vezes cada letra aparece da palavra --- ${palavraTeste}\n\n`);
separarLetras(palavraTeste)