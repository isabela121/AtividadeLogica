
function EscolhaOp() {
    let nota = 0;
    let i = 0;
    let media=0;

    while (i <= 3) {
        nota = Number(prompt("Digite a opção:"));

        media = media + nota;
        i++;
    }

    media = media /4;
    document.getElementById("resultado").innerHTML=media;
}