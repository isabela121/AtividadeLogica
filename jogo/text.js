function jogarPedraPapelTesoura(player1, player2) {
    // Normaliza as entradas
    player1 = player1.toLowerCase();
    player2 = player2.toLowerCase();

    // Verifica empate
    if (player1 === player2) {
        return "Empate!";
    }

    // Regras do jogo
    if (
        (player1 === "pedra" && player2 === "tesoura") ||
        (player1 === "papel" && player2 === "pedra") ||
        (player1 === "tesoura" && player2 === "papel")
    ) {
        return "Vencedor: Player 01";
    } else if (
        (player2 === "pedra" && player1 === "tesoura") ||
        (player2 === "papel" && player1 === "pedra") ||
        (player2 === "tesoura" && player1 === "papel")
    ) {
        return "Vencedor: Player 02";
    } else {
        return "Entrada inválida! Use: pedra, papel ou tesoura.";
    }
}

// Exemplo de uso:
let resultado = jogarPedraPapelTesoura("Pedra", "Tesoura");
console.log(resultado);