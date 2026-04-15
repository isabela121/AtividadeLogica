function verificarFruta() { //variável com a fruta desejada
    let fruta = maçã; //
    
    let preço;

    switch (fruta){
        case 'maçã':
        preço = 2.00;
        document.getElementById("resultado").innerHTML = preço;
        break;
        case 'morango':
        preço = 4.00;
        document.getElementById("resultado").innerHTML = preço;
        break;
        case 'jaca':
        preço = 3.00;
        document.getElementById("resultado").innerHTML = preço;
        break;
        case 'melancia':
        preço = 5.00;
        document.getElementById("resultado").innerHTML = preço;
        default:
            console.log("Desculpe, não temos esta fruta.");
            break; 
    }

    resultado.textContent = "A fruta " + fruta + " custa R$ " + preco.toFixed(2);

}