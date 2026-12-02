const buttons = document.querySelectorAll('[data-category]');
const products = document.querySelectorAll('[data-type]');
const search = document.getElementById('search');
let category = 'todo';

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function filterMenu() {
  const query = normalize(search.value.trim());
  let count = 0;
  products.forEach(product => {
    const matchesCategory = category === 'todo' || category === product.dataset.type;
    const matchesSearch = normalize(product.querySelector('h3').textContent).includes(query);
    product.hidden = !(matchesCategory && matchesSearch);
    if (!product.hidden) count++;
  });
  document.getElementById('results').textContent = count === 1 ? '1 opción disponible en esta muestra' : `${count} opciones en esta muestra`;
  document.querySelector('.empty').hidden = count > 0;
}

buttons.forEach(button => button.addEventListener('click', () => {
  category = button.dataset.category;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  filterMenu();
}));
search.addEventListener('input', filterMenu);
filterMenu();
