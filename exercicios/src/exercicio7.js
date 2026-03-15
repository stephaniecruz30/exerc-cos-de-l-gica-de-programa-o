// Ler quatro números inteiros e apresentar o resultado da adição e multiplicação, baseando-se nautilização do conceito da propriedade distributiva. Ou seja, se forem lidas as variáveis A, B, C, e D, devem ser somadas e multiplicadas A com B, A com C e A com D. Depois B com C, B com D e por fim C com D. Perceba que será necessário efetuar seis operações de adição e seis operações de multiplicação e apresentar doze resultados de saída.

let a = parseInt(prompt("Digite o valor de A:"));
let b = parseInt(prompt("Digite o valor de B:"));
let c = parseInt(prompt("Digite o valor de C:"));
let d = parseInt(prompt("Digite o valor de D:"));

let somaAB = a + b;
let somaAC = a + c;
let somaAD = a + d;
let somaBC = b + c;
let somaBD = b + d;
let somaCD = c + d;

let multAB =  a * b;
let multiAC = a * c;
let multiAD = a * d;
let multiBC = b * c;
let multiBD = b * d;
let multiCD = c * d;

console.log("--- RESULTADOS DA ADIÇÃO ---");
console.log(`A+B ${somaAB}`);
console.log(`A+C ${somaAC}`);
console.log(`A+D ${somaAD}`);
console.log(`B+C ${somaBC}`);
console.log(`B+D ${somaBD}`);
console.log(`C+D ${somaCD}`);

console.log("--- RESULTADOS DA MULTPLICAÇÃO ---");
console.log(`A*B ${multAB} `);
console.log(`A*C ${multiAC}`);
console.log(`A*D ${multiAD}`);
console.log(`B*C ${multiBC}`);
console.log(`B*D ${multiBD}`);
console.log(`C*D ${multiCD}`);











