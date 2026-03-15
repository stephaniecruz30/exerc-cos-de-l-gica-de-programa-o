// Elaborar um programa que efetue a apresentação do valor da conversão em real de um valor lido em dólar. O programa deve solicitar o valor da cotação do dólar e também a quantidade de dólares disponível com o usuário, para que seja apresentado o valor em moeda brasileira.

let cotacao = parseFloat(prompt("Digite a cotação atual do dólar (ex: 5.20):"));
let qtdDolares = prompt("Digite a quantidade de dólares (US$): ");

cotacao = parseFloat(cotacao);
qtdDolares = parseFloat(qtdDolares);

let totalReias = cotacao * qtdDolares;

console.log("O valor correspondente em Reais é: R$ " +  totalReias.toFixed(2));


 

