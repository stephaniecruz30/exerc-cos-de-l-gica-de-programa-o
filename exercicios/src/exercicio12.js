// Elaborar um programa que efetue a leitura de três valores (A, B e C) e apresente como resultado final à soma dos quadrados dos três valores lidos.

let a = 2;
let b = 3;
let c = 4;

let soma = a + b + c;
let resultado = Math.pow(soma, 2);
 
console.log("Valores: A=" + a + ", B=" + b + ", C=" + c);
console.log("Quadrado da soma: (" + a + "+" + b + "+" + c + ")^2 = " + resultado);
