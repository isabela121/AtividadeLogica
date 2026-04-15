// 👉 Função que faz a verificação
function verificarNumero(numero) {
    let A = null;
    let B = null;

    if (numero >= 0) {
        A = numero;
    } else {
        B = numero;
    }

    return { A, B };
}

// 👉 Troque o valor aqui para testar
let numero = -10;

// Chamando a função
let resultado = verificarNumero(numero);

// Exibindo na tela
document.getElementById("resultado").innerHTML =
    "Valor digitado: " + numero + "<br>" +
    "Valor de A: " + resultado.A + "<br>" +
    "Valor de B: " + resultado.B;