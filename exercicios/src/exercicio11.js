// Elaborar um programa que efetue a apresentação do valor da conversão em dólar de um valor lido em real. O programa deve solicitar o valor da cotação do dólar e também a quantidade de reais disponível com o usuário, para que seja apresentado o valor em moeda americana.

let cotacao = parseFloat(prompt("Digite o valor da cotação do dólar (R$):"));
let reais = parseFloat(prompt("Digite a quantidade de reais disponível (R$):"));

let dolares = reais / cotacao;

alert("Valor em dólar: US$" + dolares.toFixed(2));
console.log("Com R$" + reais.toFixed(2) + "Você compra US$" + dolares.toFixed(2));
