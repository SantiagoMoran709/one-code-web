const controls = document.querySelector('.location-controls');
const buttons = controls.querySelectorAll('[data-place]');
const locations = document.querySelectorAll('.location');

function showLocation(id) {
  locations.forEach(location => { location.hidden = location.id !== id; });
  buttons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.place === id));
  });
}

buttons.forEach(button => button.addEventListener('click', () => showLocation(button.dataset.place)));
showLocation('zona4');
controls.hidden = false;
