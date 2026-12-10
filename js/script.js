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


