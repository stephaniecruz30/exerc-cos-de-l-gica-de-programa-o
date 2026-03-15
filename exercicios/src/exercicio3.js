// Calcular e apresentar o valor do volume de uma lata de óleo, utilizando a fórmula: Volume *Raio * Altura 2 ←π

let raio = 5;
let altura = 10;
let pi = Math.PI;

let volume = pi * Math.pow(raio, 2) * altura;

console.log("O volume da lata de óleo é: " + volume.toFixed(2));
