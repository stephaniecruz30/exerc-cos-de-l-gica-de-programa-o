// Efetuar o cálculo da quantidade de litros de combustível gasta em uma viagem, utilizando u automóvel que faz 12 Km por litro. Para obter o cálculo, o usuário deve fornecer o tempo gasto(TEMPO) e a velocidade média (VELOCIDADE) durante a viagem. Desta forma, será possível obter a distância percorrida com a fórmula DISTANCIA  TEMPO * VELOCIDADE. Possuindo o valor da distância, basta calcular a quantidade de litros de combustível utilizada na viagem com a fórmula LITROS_USADOS  DISTANCIA / 12. Ao final, o programa deve apresentar os valores da velocidade média (VELOCIDADE), tempo gasto na viagem (TEMPO), a distancia percorrida (DISTANCIA) e a quantidade de litros (LITROS_USADOS) utilizada na viagem.

let tempo = parseFloat(prompt("digite o tempo gasto na viagem (horas):"));
let velocidade = parseFloat(prompt("Velocidade média (km/h):"));
const consumoPorLitro = 12;

let distancia = tempo * velocidade;
let litrosUsados = distancia / consumoPorLitro;

console.log("Velocidade média: " + velocidade + "km/h");
console.log("Tempo gasto: " + tempo + " horas" );
console.log("Distância Percorrida:" + distancia + "km");
console.log("Quantidade de Litros: " + litrosUsados.toFixed(2) + "Litros");



