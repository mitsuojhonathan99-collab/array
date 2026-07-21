const prompt =require('prompt-sync')();

const quantidade =parseInt(prompt('Quantos numeros deseja cadastar?'));
const cores=[]

for(let i =0;i<quantidade;i++){
    cores.push(prompt(`digite a cor ${i + 1}:`));
}
console.log(cores[0]);
console.log(cores[cores.length-1]);