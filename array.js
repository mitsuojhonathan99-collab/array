const prompt = require("prompt-sync")();

let frutas = [];

for (let i = 0; i < 5; i++) {
    frutas.push(prompt("Digite uma fruta: "));
}

console.log("Sua lista de frutas:");
console.log(frutas);