function EscolhaOp() {
    let nivel = prompt("Digite a opção:");
    let desconto = 0;

    switch (nivel){
        case 'platinum':
        desconto = 5
        document.getElementById("resultado").innerHTML = desconto
        break;
        case 'gold':
        desconto = 3
        document.getElementById("resultado").innerHTML = desconto
        break;
        case 'silver':
        desconto = 1
        document.getElementById("resultado").innerHTML = desconto
        break;
        default:
            desconto = 0;
            break; 
    }
}