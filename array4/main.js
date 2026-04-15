const nomes = ['isa', 'mara', 'ana', 'tina', 'bel'];
const idades = [10, 20, 30, 40, 50];

let quantidadeMaior18 = 0;
let pessoasMaior18 = [];

for (let i = 0; i < nomes.length; i++) {
    if (idades[i] > 18) {
        quantidadeMaior18++;
        pessoasMaior18.push(nomes[i]);
    }
}

console.log('Quantidade de pessoas com idade maior que 18:', quantidadeMaior18);
console.log('Pessoas com mais de 18 anos:', pessoasMaior18);