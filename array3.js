const prompt =require('prompt-sync')();

const quantidade =Number(prompt('Quantos numeros deseja cadastar?'));
const numeros=[]

for(let i =0;i<quantidade;i++){
    numeros.push(prompt(`digite quantos numeros ${i + 1}:`));
}

console.log(numeros.length);