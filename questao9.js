const palavraTesteA = "Bruno"
const palavraTesteB = "Ovo"
let palavraInversa = ''

function InvertendoPalavra(palavraVerificada){
    for(let i = palavraVerificada.length - 1; i >= 0; i--){
        palavraInversa += palavraVerificada[i].toLowerCase()
    }

    if(palavraInversa === palavraVerificada.toLowerCase()){
        console.log(`A palavra ${palavraVerificada} é um palíndromo!`);
        palavraInversa = ''
    } else {
        console.log(`A palavra ${palavraVerificada} não é um palíndromo e o inverso dela resulta em ${palavraInversa}`);
        palavraInversa = ''
    }
}

InvertendoPalavra(palavraTesteA)
InvertendoPalavra(palavraTesteB)