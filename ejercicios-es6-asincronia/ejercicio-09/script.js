const img = document.querySelector('.random-image');
const nameEl = document.querySelector('#pokemon-name');

async function loadRandomPokemon() {
  try {
    // Generamos un número aleatorio entre 1 y 151 (primera generación)
    const randomId = Math.floor(Math.random() * 151) + 1;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
    const pokemon = await response.json();

    // Usamos el sprite oficial (front_default)
    img.src = pokemon.sprites.other['official-artwork'].front_default;
    img.alt = pokemon.name;
    nameEl.textContent = pokemon.name;
  } catch (error) {
    console.error('Error al cargar el Pokémon:', error);
  }
}

loadRandomPokemon();
