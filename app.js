const PRODUCTS_URL = './products.json';
const CART_KEY = 'commonGoods.cart.v1';
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const grid = document.querySelector('#product-grid');
const searchInput = document.querySelector('#search-input');
const categoryFilter = document.querySelector('#category-filter');
const sortSelect = document.querySelector('#sort-select');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const activeFilters = document.querySelector('#active-filters');
const activeFilterText = document.querySelector('#active-filter-text');
const cartPanel = document.querySelector('#cart-panel');
const cartBackdrop = document.querySelector('#cart-backdrop');
const cartItems = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const cartSummary = document.querySelector('#cart-summary');
const toast = document.querySelector('#toast');

let products = [];
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter(item => Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  catch { showToast('Cart could not be saved in this browser.'); }
}

function formatPrice(value) { return currency.format(value); }

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function populateCategories() {
  const categories = [...new Set(products.map(product => product.category))].sort();
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sort = sortSelect.value;

  const visible = products.filter(product => {
    const matchesSearch = !query || product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === 'price-asc') visible.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') visible.sort((a, b) => b.price - a.price);
  if (sort === 'rating-desc') visible.sort((a, b) => b.rating - a.rating);
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  grid.replaceChildren();
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'product' : 'products'}`;
  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;

  visible.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image-wrap">
        <img class="product-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt || product.name)}" loading="lazy">
        <span class="rating-pill">★ ${Number(product.rating).toFixed(1)}</span>
        <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${escapeHTML(product.name)} to cart">+</button>
      </div>
      <div class="product-info">
        <p class="product-category">${escapeHTML(product.category)}</p>
        <h3 class="product-name">${escapeHTML(product.name)}</h3>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span><span class="product-rating">★ ${Number(product.rating).toFixed(1)}</span></div>
      </div>`;
    const image = card.querySelector('img');
    image.addEventListener('error', () => {
      image.src = 'https://placehold.co/600x700/e9e8dc/46513d?text=Common+Goods';
    }, { once: true });
    grid.append(card);
  });

  const hasFilters = searchInput.value.trim() || categoryFilter.value !== 'all';
  activeFilters.hidden = !hasFilters;
  activeFilterText.textContent = [searchInput.value.trim() ? `Search: “${searchInput.value.trim()}”` : '', categoryFilter.value !== 'all' ? categoryFilter.value : ''].filter(Boolean).join(' · ');
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  renderCart();
  showToast(`${product.name} added to your cart`);
}

function changeQuantity(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast('Item removed from cart');
}

function renderCart() {
  cart = cart.filter(item => products.some(product => product.id === item.id));
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(product => product.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  document.querySelector('#cart-count').textContent = itemCount;
  document.querySelector('#cart-heading-count').textContent = `(${itemCount})`;
  document.querySelector('#cart-total').textContent = formatPrice(total);
  cartEmpty.hidden = itemCount > 0;
  cartSummary.hidden = itemCount === 0;
  cartItems.hidden = itemCount === 0;
  cartItems.replaceChildren();

  cart.forEach(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return;
    const row = document.createElement('article');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt || product.name)}">
      <div>
        <h3 class="cart-item-name">${escapeHTML(product.name)}</h3>
        <p class="cart-item-category">${escapeHTML(product.category)}</p>
        <p class="cart-item-price">${formatPrice(product.price)}</p>
        <div class="cart-item-actions">
          <div class="qty-control" aria-label="Quantity controls for ${escapeHTML(product.name)}">
            <button type="button" data-quantity="${product.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
        </div>
      </div>
      <span class="cart-line-total">${formatPrice(product.price * item.quantity)}</span>`;
    const image = row.querySelector('img');
    image.addEventListener('error', () => { image.src = 'https://placehold.co/160x180/e9e8dc/46513d?text=Item'; }, { once: true });
    cartItems.append(row);
  });
}

function openCart() {
  cartPanel.classList.add('open');
  cartPanel.setAttribute('aria-hidden', 'false');
  cartBackdrop.hidden = false;
  requestAnimationFrame(() => cartBackdrop.classList.add('visible'));
  document.body.style.overflow = 'hidden';
  document.querySelector('#close-cart').focus();
}

function closeCart() {
  cartPanel.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
  cartBackdrop.classList.remove('visible');
  document.body.style.overflow = '';
  setTimeout(() => { if (!cartPanel.classList.contains('open')) cartBackdrop.hidden = true; }, 260);
  document.querySelector('#cart-toggle').focus();
}

searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);
sortSelect.addEventListener('change', renderProducts);
document.querySelector('#clear-filters').addEventListener('click', clearFilters);
document.querySelector('#empty-reset').addEventListener('click', clearFilters);
function clearFilters() {
  searchInput.value = '';
  categoryFilter.value = 'all';
  sortSelect.value = 'featured';
  renderProducts();
}
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(Number(button.dataset.add));
});
cartItems.addEventListener('click', event => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) changeQuantity(Number(quantityButton.dataset.quantity), Number(quantityButton.dataset.delta));
  if (removeButton) removeFromCart(Number(removeButton.dataset.remove));
});
document.querySelector('#cart-toggle').addEventListener('click', openCart);
document.querySelector('#close-cart').addEventListener('click', closeCart);
document.querySelector('#continue-shopping').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape' && cartPanel.classList.contains('open')) closeCart(); });
document.querySelector('#checkout-button').addEventListener('click', () => showToast('This is a demo catalogue — checkout is not enabled yet.'));

async function init() {
  try {
    const response = await fetch(PRODUCTS_URL);
    if (!response.ok) throw new Error('Could not load the product catalogue.');
    const data = await response.json();
    if (!Array.isArray(data) || data.length < 12) throw new Error('The product catalogue data is incomplete.');
    products = data;
    populateCategories();
    renderProducts();
    renderCart();
  } catch (error) {
    resultCount.textContent = 'Catalogue unavailable';
    grid.hidden = true;
    emptyState.hidden = false;
    emptyState.querySelector('h3').textContent = 'We could not load the catalogue';
    emptyState.querySelector('p').textContent = 'Please refresh the page. If you opened this file directly, run it from a local web server.';
    console.error(error);
  }
}

init();