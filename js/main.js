
function MudarTexto() {
    document.getElementById("teste").innerHTML = "NOVO TEXTO DO PARÁGRAFO"
}


function PedirNome() {
    const nome = prompt("Digite seu nome");
    document.getElementById("nomeHTML").innerHTML = nome;
}

function PedirIdade() {
    let ano = Number(prompt("Digite ano de nascimento"));
    let idade;


    idade = 2026 - ano;

    document.getElementById("idade").innerHTML = idade;

    if (idade >= 18 && idade < 65) {
        document.getElementById("voto").innerHTML = "Voto Obrigatório";
    } else if (idade >= 65 || idade >= 16 && idade <= 17) {
        document.getElementById("voto").innerHTML = "Voto Facultativo";
    } else {
        document.getElementById("voto").innerHTML = "Não votante";
    }
}
