const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.voice-card')];
const search = document.querySelector('#search');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
let filter = 'all';

function updateVoices() {
  const query = search.value.trim().toLocaleLowerCase('ja');
  let visible = 0;
  cards.forEach((card) => {
    const matchesFilter = filter === 'all' || card.dataset[filter] === 'yes';
    const matchesQuery = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase('ja').includes(query);
    card.hidden = !(matchesFilter && matchesQuery);
    if (!card.hidden) visible++;
  });
  count.textContent = `SHOWING ${String(visible).padStart(2, '0')} / 10`;
  empty.hidden = visible > 0;
}

filters.forEach((button) => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  filters.forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  updateVoices();
}));
search.addEventListener('input', updateVoices);

