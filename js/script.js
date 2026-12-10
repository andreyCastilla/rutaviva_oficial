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

// 4. Precio según destino, viajeros y noches
function calculatePrice() {
  if (!people.validity.valid || !trip.value) return null;
  if (trip.value === 'tayrona') return {total: Number(people.value) * 85000, detail: `${people.value} viajero(s) × $85.000`};
  if (!nights.validity.valid) return null;
  const rooms = Math.ceil(Number(people.value) / 2);
  return {total: rooms * Number(nights.value) * 120000, detail: `${rooms} habitación(es) × ${nights.value} noche(s) × $120.000`};
}
function updatePrice() {
  const hotel = trip.value === 'santa-marta';
  $('night-field').hidden = nights.disabled = !hotel;
  const price = calculatePrice();
  $('selected-trip').textContent = trip.value ? trip.options[trip.selectedIndex].text : 'Selecciona un viaje';
  $('total').textContent = price ? money(price.total) : '—';
  $('price-breakdown').textContent = price ? price.detail : 'Selecciona un viaje y cantidades válidas.';
  $('booking-status').textContent = '';
}
form.addEventListener('input', e => {
  updatePrice();
  if (e.target.getAttribute('aria-invalid') === 'true') validateField(e.target);
  if (nights.disabled) validateField(nights);
});

