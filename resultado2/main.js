function PositivoNegativo(){
    let num = Number(prompt("Digite o valor"));
    let teste;

    teste = num % 2;

    if(teste != 0){
        document.getElementById("resultado").innerHTML = "Positivo";
    }else if (teste == 0) {
        document.getElementById("resultado").innerHTML = "Negativo";
    }else{
         document.getElementById("resultado").innerHTML = "Numero não identificado";
    }
}