// Ejercicio 41 - Simular tirada de dado
function rollDice(faces) {
  // Math.random() devuelve un número entre 0 y 1 (sin incluir 1)
  // Multiplicamos por el número de caras y redondeamos hacia arriba
  return Math.floor(Math.random() * faces) + 1;
}

console.log(rollDice(6));   // dado de 6 caras
console.log(rollDice(20));  // dado de 20 caras
console.log(rollDice(100)); // dado de 100 caras
