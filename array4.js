const prompt =require('prompt-sync')();

const quantidade =parseInt(prompt('Quantos elementos deseja cadastar?'));
const elemento=['água','fogo','terra',]

for(let i =0;i<quantidade;i++){
    elemento.push(prompt(`digite o elemento ${i + 1}:`));
}
elemento.push(vento)
console.log(elemento);
