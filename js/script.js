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

// 5. Validar y gestionar la agenda local
const key = 'rutaviva-agenda-v1', list = $('agenda-list');
let agenda = [];
try {
  const stored = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(stored)) agenda = stored.filter(item => item && typeof item.id === 'string' && typeof item.destination === 'string' && typeof item.date === 'string' && Number.isFinite(item.total));
} catch { $('agenda-status').textContent = 'No se pudo recuperar la agenda.'; }
function saveAgenda() {
  try { localStorage.setItem(key, JSON.stringify(agenda)); return true; }
  catch { $('agenda-status').textContent = 'Agenda temporal: el navegador no permite guardar los cambios.'; return false; }
}
function renderAgenda() {
  list.replaceChildren();
  $('agenda-empty').hidden = agenda.length > 0;
  for (const item of agenda) {
    const row = document.createElement('article');
    row.className = 'saved-trip';
    const info = document.createElement('div');
    const title = document.createElement('strong');
    const details = document.createElement('p');
    title.textContent = item.destination;
    details.textContent = `${item.date} · ${item.people} viajero(s)${item.nights ? ' · ' + item.nights + ' noche(s)' : ''} · ${money(item.total)}`;
    info.append(title, details);
    const cancel = document.createElement('button');
    cancel.type = 'button'; cancel.className = 'cancel-trip'; cancel.textContent = 'Cancelar';
    cancel.addEventListener('click', () => {
      agenda = agenda.filter(saved => saved.id !== item.id);
      if (saveAgenda()) $('agenda-status').textContent = 'Viaje eliminado de tu agenda.';
      renderAgenda();
    });
    row.append(info, cancel); list.append(row);
  }
}
function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function validateField(field) {
  const messages = {
    trip: 'Selecciona un destino.',
    date: 'Elige una fecha válida, desde hoy.',
    people: 'Indica entre 1 y 20 viajeros.',
    nights: 'Indica entre 1 y 30 noches.',
    name: 'Escribe tu nombre (mínimo 2 caracteres).',
    email: 'Escribe un correo electrónico válido.'
  };
  const invalid = !field.disabled && (!field.validity.valid ||
    (field.id === 'name' && field.value.trim().length < 2));
  field.setAttribute('aria-invalid', String(invalid));
  $(field.id + '-error').textContent = invalid ? messages[field.id] : '';
  return !invalid;
}
$('date').min = today();
form.addEventListener('submit', e => {
  e.preventDefault();
  $('date').min = today();
  let firstError;
  for (const field of form.querySelectorAll('input, select')) {
    if (!validateField(field) && !firstError) firstError = field;
  }
  const price = calculatePrice();
  if (firstError || !price) { $('booking-status').textContent = 'Revisa los campos indicados.'; firstError?.focus(); return; }
  agenda.push({id: Date.now() + '-' + Math.random(), destination: trip.options[trip.selectedIndex].text, date: $('date').value, people: Number(people.value), nights: nights.disabled ? 0 : Number(nights.value), total: price.total});
  const saved = saveAgenda(); renderAgenda(); form.reset(); updatePrice();
  $('booking-status').textContent = saved ? '¡Viaje agendado! Consulta Mis viajes.' : 'Viaje añadido a tu agenda temporal.';
  if (saved) $('agenda-status').textContent = 'Viaje guardado en este navegador.';
});
updatePrice(); renderAgenda();
