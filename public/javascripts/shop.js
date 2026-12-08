import {products as catalog } from './products.js';

const cart = {};
const container = document.getElementById('products');
const cartStatus = document.getElementById('cartStatus');

// Update cart summary only when Add to Cart is clicked
function updateCartSummary() {
  let totalItems = 0;
  let totalPrice = 0;
  Object.entries(cart).forEach(([idx, qty]) => {
    totalItems += qty;
    totalPrice += catalog[idx].price * qty;
  });
  const label = totalItems === 1 ? 'item' : 'items';
  cartStatus.textContent = `Cart: ${totalItems} ${label} ($${totalPrice.toFixed(2)})`;
}

// Create each product card with independent quantity state
function createProductCard(item, idx) { 
  let selectedQty = 1;
  const col = document.createElement('div');
  col.className = 'col-6 col-md-4 col-lg-3 mb-3';
  col.innerHTML = `
    <div class="card">
      <img src="${item.img}" class="card-img-top" alt="${item.title}">
      <div class="card-body">
        <h5 class="card-title">${item.title}</h5>
        <p class="card-text">$${item.price.toFixed(2)}</p>
        <div class="quantities mb-2">
          <button class="decBtn">-</button>
          <span class="quantityValue">1</span>
          <button class="incBtn">+</button>
        </div>
        <div>
          <button class="addBtn">Add to Cart</button>
        </div>
      </div>
    </div>
  `;

  const card = col.querySelector('.card');
  const qtyVal = card.querySelector('.quantityValue');

  card.querySelector('.decBtn').addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      qtyVal.textContent = selectedQty;
    }
  });

  card.querySelector('.incBtn').addEventListener('click', () => {
    selectedQty += 1;
    qtyVal.textContent = selectedQty;
  });

  card.querySelector('.addBtn').addEventListener('click', () => {
    cart[idx] = (cart[idx] || 0) + selectedQty;
    updateCartSummary();
    selectedQty = 1;
    qtyVal.textContent = selectedQty;
  });

  return col;
}

catalog.forEach((item, idx) => container.appendChild(createProductCard(item, idx)));

document.getElementById('checkout').addEventListener('click', () => {
  const selected = Object.entries(cart).map(([idx, quantity]) => ({
    title: catalog[idx].title,
    price: catalog[idx].price,
    quantity
  }));
  localStorage.setItem('shoppingCart', JSON.stringify(selected));
  window.location.href = '/checkout';
});
