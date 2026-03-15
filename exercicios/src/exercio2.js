// Ler uma temperatura em graus Fahrenheit e apresentá-la convertida em graus Celsius. A fórmula de conversão é C  (F - 32) * (5/9) , sendo F a temperatura em Fahrenheit e C a temperatura em Celsius.
let fahrenheit = prompt();
let f = parseFloat(fahrenheit);
let celsius = (f - 32) * (5 / 9);
 
alert( f + "°F equivale a " + celsius.toFixed(2) + "°C");

console.log(`${f}°F = ${celsius.toFixed(2)} °C `);