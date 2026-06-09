const select = document.querySelector('#character-list');
const img = document.querySelector('.character-image');

// Guardamos los personajes para acceder a ellos al cambiar el select
let characters = [];

async function loadCharacters() {
  try {
    const response = await fetch('https://thronesapi.com/api/v2/Characters');
    characters = await response.json();

    // Rellenamos el select con los nombres
    characters.forEach((character, index) => {
      const option = document.createElement('option');
      option.value = index;
      option.textContent = character.fullName;
      select.appendChild(option);
    });

    // Mostramos la imagen del primer personaje al cargar
    if (characters.length > 0) {
      img.src = characters[0].imageUrl;
      img.alt = characters[0].fullName;
    }
  } catch (error) {
    console.error('Error al cargar los personajes:', error);
  }
}

// Al cambiar el select, actualizamos la imagen
select.addEventListener('change', (event) => {
  const selected = characters[event.target.value];
  img.src = selected.imageUrl;
  img.alt = selected.fullName;
});

loadCharacters();
