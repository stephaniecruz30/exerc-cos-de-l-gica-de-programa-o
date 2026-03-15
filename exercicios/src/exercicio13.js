// Elaborar um programa que efetue a leitura de três valores (A,B e C) e apresente como resultado final o quadrado da soma dos três valores lidos.

let a = parseFloat(prompt("Digite o valor de A:"));
let b = parseFloat(prompt("Digite o valr de B:"));
let c = parseFloat(prompt("Digite o valor de C:"));

let soma = a + b + c;
let resultado = Math.pow(soma, 2);

alert("O quadrado da soma (" + a + " + " + b + " + " + c + ") é: " + resultado);

console.log(resultado);
