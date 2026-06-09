// Ejercicio 40 - findArrayIndex y removeItem
function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

console.log(findArrayIndex(mainCharacters, "Rey"));       // 4
console.log(findArrayIndex(mainCharacters, "Yoda"));      // -1

console.log(removeItem([...mainCharacters], "Han Solo")); // sin Han Solo
console.log(removeItem([...mainCharacters], "Luke"));     // sin Luke
