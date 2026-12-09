import { getJSON, postJSON } from './fetchHelper.js';

// Render selected cart items from localStorage and clear cart after checkout
const items = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
const summary = document.getElementById('summary');
const paymentSection = document.getElementById('paymentSection');
const confirmation = document.getElementById('confirmation');
const paymentError = document.getElementById('paymentError');
const placeOrderBtn = document.getElementById('placeOrderBtn');

const cardNameInput = document.getElementById('cardName');
const cardNumberInput = document.getElementById('cardNumber');
const cardExpiryInput = document.getElementById('cardExpiry');
const cardCvvInput = document.getElementById('cardCvv');

if (items.length > 0) {
  let total = 0;
  const ul = document.createElement('ul');
  items.forEach((item) => {
    const sub = item.price * item.quantity;
    total += sub;
    const li = document.createElement('li');
    li.textContent = `${item.title} x${item.quantity} - $${sub.toFixed(2)}`;
    ul.appendChild(li);
  });

  const heading = document.createElement('h3');
  heading.textContent = 'Order Summary';
  const totalP = document.createElement('p');
  totalP.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;

  summary.append(heading, ul, totalP);
} else {
  summary.innerHTML = '<h3>Order Summary</h3><p>Your cart is empty. Add items from the shop before placing an order.</p>';
  placeOrderBtn.disabled = true;
}

async function loadSavedPayment() {
  try {
    const payment = await getJSON('/api/profile/payment');
    if (payment.card_name) cardNameInput.value = payment.card_name;
    if (payment.card_number) cardNumberInput.value = payment.card_number;
    if (payment.card_expiry) cardExpiryInput.value = payment.card_expiry;
    if (payment.card_cvv) cardCvvInput.value = payment.card_cvv;
  } catch (error) {
    console.error('Unable to load saved payment info:', error);
  }
}

function validatePayment(cardName, cardNumber, cardExpiry, cardCvv) {
  if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
    return 'All payment fields are required.';
  }
  if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(cardName)) {
    return 'Enter a valid name on card.';
  }
  const digitsOnly = cardNumber.replace(/[\s-]/g, '');
  if (!/^\d{13,19}$/.test(digitsOnly)) {
    return 'Card number must be 13 to 19 digits.';
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
    return 'Expiration date must be in MM/YY format.';
  }
  if (!/^\d{3,4}$/.test(cardCvv)) {
    return 'CVV must be 3 or 4 digits.';
  }
  return '';
}

document.getElementById('paymentForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  paymentError.textContent = '';

  if (items.length === 0) {
    paymentError.textContent = 'Cannot place an order with an empty cart.';
    return;
  }

  const cardName = cardNameInput.value.trim();
  const cardNumber = cardNumberInput.value.trim();
  const cardExpiry = cardExpiryInput.value.trim();
  const cardCvv = cardCvvInput.value.trim();

  const errMsg = validatePayment(cardName, cardNumber, cardExpiry, cardCvv);
  if (errMsg) {
    paymentError.textContent = errMsg;
    return;
  }

  try {
    await postJSON('/api/profile/payment', {
      cardName,
      cardNumber,
      cardExpiry,
      cardCvv
    });
    paymentSection.classList.add('hidden');
    confirmation.classList.remove('hidden');
    localStorage.removeItem('shoppingCart');
  } catch (error) {
    paymentError.textContent = 'Unable to process order. Please try again.';
    console.error('There was a problem with the fetch operation:', error);
  }
});

loadSavedPayment();
