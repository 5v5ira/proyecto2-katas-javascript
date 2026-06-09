// Ejercicio 7 - filter() + reduce() con videojuegos RPG

const videogames = [
  { name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5 },
  { name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5 },
  { name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8 },
  { name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5 },
  { name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5 },
  { name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10 },
];

// Filtrar solo los RPG (usando .find() para buscar el género dentro del array)
const rpgGames = videogames.filter(game => game.genders.find(g => g === 'RPG'));

// Calcular la media de sus scores con reduce
const rpgAverage = rpgGames.reduce((acc, game) => acc + game.score, 0) / rpgGames.length;

console.log('Juegos RPG:', rpgGames);
console.log('Media de score RPG:', rpgAverage);
