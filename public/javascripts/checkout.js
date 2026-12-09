// Render selected cart items from localStorage and clear cart after checkout
const items = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
const summary = document.getElementById('summary');
const paymentSection = document.getElementById('paymentSection');
const confirmation = document.getElementById('confirmation');
const paymentStatus = document.getElementById('paymentStatus');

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
  summary.innerHTML = '<h3>Order Summary</h3><p>Your cart is empty.</p>';
}

function completeOrder(hasPaymentInfo) {
  paymentSection.classList.add('hidden');
  confirmation.classList.remove('hidden');
  paymentStatus.textContent = hasPaymentInfo
    ? 'Payment details received.'
    : 'Payment bypassed.';
  localStorage.removeItem('shoppingCart');
}

document.getElementById('paymentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = ['cardName', 'cardNumber', 'cardExpiry', 'cardCvv'];
  const hasPaymentInfo = fields.some((id) => document.getElementById(id).value.trim() !== '');
  completeOrder(hasPaymentInfo);
});

document.getElementById('bypassPaymentBtn').addEventListener('click', () => {
  completeOrder(false);
});
