// Ejercicio 42 - Swap: intercambiar posiciones en un array
function swap(array, index1, index2) {
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;
  return array;
}

const fantasticFour = ["La antorcha humana", "Mr. Fantástico", "La mujer invisible", "La cosa"];

console.log(swap([...fantasticFour], 0, 3)); // intercambia posición 0 y 3
console.log(swap([...fantasticFour], 1, 2)); // intercambia posición 1 y 2
