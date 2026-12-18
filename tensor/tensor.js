const search = document.getElementById('tensor-search');
const noResults = document.getElementById('no-results');
const categories = [...document.querySelectorAll('.category')].map(element => ({
  element,
  title: element.querySelector('summary').textContent.toLowerCase(),
  count: element.querySelector('.count'),
  cards: [...element.querySelectorAll('.gallery > li')].map(card => ({
    element: card,
    text: [card.dataset.tag, card.querySelector('img').alt].join(' ').toLowerCase()
  }))
}));
let openBeforeSearch;

function filterLibrary() {
  const query = search.value.trim().toLowerCase();
  if (query && !openBeforeSearch) {
    openBeforeSearch = new Set(categories.filter(({ element }) => element.open).map(({ element }) => element));
  }

  let hasResults = false;
  for (const { element, title, count, cards } of categories) {
    const titleMatches = title.includes(query);
    let visibleCount = 0;
    for (const card of cards) {
      card.element.hidden = !titleMatches && !card.text.includes(query);
      if (!card.element.hidden) visibleCount += 1;
    }
    element.hidden = !titleMatches && visibleCount === 0;
    if (query) element.open = !element.hidden;
    else if (openBeforeSearch) element.open = openBeforeSearch.has(element);
    if (count) count.textContent = visibleCount;
    if (!element.hidden) hasResults = true;
  }

  noResults.hidden = hasResults;
  if (!query) openBeforeSearch = undefined;
}

function revealLinkedCard() {
  const target = document.getElementById(location.hash.slice(1));
  const category = target?.closest('.category');
  if (category) {
    category.open = true;
    target.scrollIntoView();
  }
}

search.hidden = false;
search.addEventListener('input', filterLibrary);
window.addEventListener('hashchange', revealLinkedCard);
revealLinkedCard();
