// Efetuar o cálculo e a apresentação do valor de uma prestação em atraso, utilizando a fórmula PRESTACAO  VALOR + (VALOR * TAXA/100) * TEMPO).

let valor = parseFloat(prompt(" Iforme o valor original da prestação:"));
let taxa = parseFloat(prompt("Informe a taxa de juros (ao dia/mês):"));
let tempo = parseFloat(prompt("Informe o tempo de atraso(dias/meses):"));

let prestacaoAtualizada = valor + (valor * (taxa/ 100) * tempo);

alert("O valor da prestação com atraso é: R$ " + prestacaoAtualizada.toFixed(2));
console.log("Prestação Atualizada:" + prestacaoAtualizada.toFixed(2));
