const prompt =require('prompt-sync')();

const quantidade =Number(prompt('Quantos numeros deseja cadastar?'));
let soma =0;
const numeros=[]


for(let i =0;i<quantidade;i++){
    numeros.push(parseInt(prompt(`digite quantos numeros ${i + 1}:`)));
    soma =soma +numeros[i];
}

console.log(soma);