const products = [
  { id: 'sand', type: 'hijab', category: 'Хиджабы', name: 'Песочный модал', color: 'Песок', x: '0%', y: '0%', description: 'Светлый матовый платок для монохромного образа. Песочный оттенок хорошо сочетается с молочным, графитом и оливой.' },
  { id: 'olive', type: 'hijab', category: 'Хиджабы', name: 'Оливковый платок', color: 'Олива', x: '50%', y: '0%', description: 'Приглушённый зелёный оттенок хорошо смотрится рядом с песочным комплектом и тёмной абайей.' },
  { id: 'chocolate', type: 'hijab', category: 'Хиджабы', name: 'Шоколадный шифон', color: 'Шоколад', x: '100%', y: '0%', description: 'Полупрозрачная текстура и тёплый глубокий тон. Для большей плотности платок можно сочетать с боне.' },
  { id: 'abaya', type: 'clothes', category: 'Абайи и комплекты', name: 'Чёрная абайя', color: 'Чёрный', x: '0%', y: '100%', description: 'Длинная абайя свободного кроя с широким рукавом. В образе её можно дополнить платком в тон или более светлым оттенком.' },
  { id: 'set', type: 'clothes', category: 'Абайи и комплекты', name: 'Песочный комплект', color: 'Лён', x: '50%', y: '100%', description: 'Удлинённая туника и широкие брюки в единой гамме. Здесь комплект показан с оливковым платком.' },
  { id: 'underscarf', type: 'accessories', category: 'Аксессуары', name: 'Молочное боне', color: 'Молочный', x: '100%', y: '100%', description: 'Шапочка под платок в нейтральном оттенке. Подходит в качестве основы для светлых платков.' }
];

const grid = document.querySelector('#product-grid');
const filters = document.querySelector('.filters');
const statusText = document.querySelector('#catalog-status');
const dialog = document.querySelector('#product-dialog');
const detailImage = dialog.querySelector('.detail-image');
let activeCard;

function imagePosition(element, product) {
  element.style.setProperty('--pos-x', product.x);
  element.style.setProperty('--pos-y', product.y);
}

function createCard(product) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.product = product.id;
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', `Подробнее — ${product.name}`);
  card.innerHTML = '<span class="card-image"><span class="card-photo" aria-hidden="true"></span><span class="card-arrow" aria-hidden="true">↗</span></span><span class="card-info"><span class="card-name"></span><span class="card-color"></span></span>';
  imagePosition(card.querySelector('.card-photo'), product);
  card.querySelector('.card-name').textContent = product.name;
  card.querySelector('.card-color').textContent = product.color;
  return card;
}

function applyFilter(type) {
  const visible = type === 'all' ? products : products.filter(product => product.type === type);
  grid.replaceChildren(...visible.map(createCard));
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === type));
  }
  statusText.textContent = `Показано образов: ${visible.length}`;
}

filters.hidden = false;
applyFilter('all');
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (button) applyFilter(button.dataset.filter);
});
document.querySelector('[data-select]').addEventListener('click', event => {
  applyFilter(event.currentTarget.dataset.select);
});

grid.addEventListener('click', event => {
  const card = event.target.closest('button[data-product]');
  if (!card) return;
  const product = products.find(item => item.id === card.dataset.product);
  imagePosition(detailImage, product);
  detailImage.setAttribute('aria-label', product.name);
  dialog.querySelector('.detail-category').textContent = product.category;
  dialog.querySelector('#detail-title').textContent = product.name;
  dialog.querySelector('.detail-description').textContent = product.description;
  activeCard = card;
  dialog.showModal();
});

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => activeCard?.focus());
