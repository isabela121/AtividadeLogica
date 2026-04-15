function ParImpar(){
    let num = Number(prompt("Digite o valor"));
    let teste;

    teste = num % 2;

    if(teste != 0){
        document.getElementById("resultado").innerHTML = "Impar";
    }else if (teste == 0) {
        document.getElementById("resultado").innerHTML = "Par";
    }else{
         document.getElementById("resultado").innerHTML = "Numero não identificado";
    }
}