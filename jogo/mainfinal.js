function EscolhaOp() {
    let user01 = prompt("Player 01: Pedra, papel ou tesoura?")
    let used02 = prompt("Player 02: Pedra, papel ou tesoura?")

    if (user01 == "pedra" && user02 == "tesoura"
        || user01 == "papel" && user02 == "pedra"
        || user01 == "tesoura" && user02 == "papel"
    ) {

    document.getElementById("resultado").innerHTML = "Player01 ganhou";

    }
    else if (user02 == "pedra" && user01 == "tesoura"
        || user02 == "papel" && user01 == "pedra "
        || user02 == "papel" && user01 == "pedra ") {

         }

    document.getElementById("resultado").innerHTML = "Player02 ganhou";
        } else {
 document.getElementById("resultado").innerHTML = "Empate";
        }