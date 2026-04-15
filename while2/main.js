function contagemDecrescente() {
    let numero = 100;
   

    while (numero >= 1) {
        texto += numero + " ";
        numero--;
    }

    console.log("resultado").innerText = texto;
}