const $ = id => document.getElementById(id);
const money = value => '$' + value.toLocaleString('es-CO') + ' COP';
const form = $('booking'), trip = $('trip'), people = $('people'), nights = $('nights');
const nav = $('nav'), menu = $('menu');

// 1. Menú móvil
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// 2. Filtro del catálogo
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-type]');
for (const button of filters) button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  for (const card of cards) {
    card.hidden = button.dataset.filter !== 'todos' && card.dataset.type !== button.dataset.filter;
    if (!card.hidden) count++;
  }
  $('filter-status').textContent = `${count} viajes visibles.`;
});

// 3. Selección de destino
for (const button of document.querySelectorAll('[data-trip]')) button.addEventListener('click', () => {
  trip.value = button.dataset.trip;
  updatePrice();
  if (trip.getAttribute('aria-invalid') === 'true') validateField(trip);
  if (nights.disabled) validateField(nights);
  $('reserva').scrollIntoView();
  trip.focus({preventScroll: true});
});


