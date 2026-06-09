// 1.1 Lista ul > li con países
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement('ul');
for (const country of countries) {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
}
document.body.appendChild(ulCountries);

// 1.2 Eliminar elemento con clase .fn-remove-me
document.querySelector('.fn-remove-me').remove();

// 1.3 Lista ul > li de coches dentro del div con data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHereDiv = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
for (const car of cars) {
  const li = document.createElement('li');
  li.textContent = car;
  ulCars.appendChild(li);
}
printHereDiv.appendChild(ulCars);

// 1.4 Crear divs con h4 e img para cada país
const countriesWithImg = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const gallery = document.createElement('div');
gallery.id = 'gallery';

for (const item of countriesWithImg) {
  const div = document.createElement('div');
  div.classList.add('card');

  const h4 = document.createElement('h4');
  h4.textContent = item.title;

  const img = document.createElement('img');
  img.src = item.imgUrl;
  img.alt = item.title;

  div.appendChild(h4);
  div.appendChild(img);
  gallery.appendChild(div);
}

document.body.appendChild(gallery);

// 1.5 Botón que elimina el último div de la galería
const btnRemoveLast = document.createElement('button');
btnRemoveLast.textContent = 'Eliminar último';
btnRemoveLast.addEventListener('click', () => {
  const cards = gallery.querySelectorAll('.card');
  if (cards.length > 0) {
    cards[cards.length - 1].remove();
  }
});
document.body.appendChild(btnRemoveLast);

// 1.6 Botón en cada card que elimina esa card
const cards = gallery.querySelectorAll('.card');
cards.forEach(card => {
  const btn = document.createElement('button');
  btn.textContent = 'Eliminar';
  btn.addEventListener('click', () => card.remove());
  card.appendChild(btn);
});
