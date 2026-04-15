function jogarPedraPapelTesoura(player1, player2) {
    if (player1 === player2) {
        return "Empate! Ambos escolheram " + player1;
    } if (player1 === 'pedra' && player2 === 'papel') {
        return "Player 1 venceu com papel!";
    } if (player1 === 'pedra' && player2 === 'tesoura') {
        return "Player 2 venceu com tesoura!";
    } else {
        return "Escolha inválida, use 'pedra' ou 'tesoura'";
    }
}

// Exemplos de uso
console.log(jogarPedraPapelTesoura('pedra')); 
console.log(jogarPedraPapelTesoura('tesoura')); 















