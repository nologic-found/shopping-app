// Render selected cart items from localStorage and clear cart after checkout
const items = JSON.parse(localStorage.getItem('shoppingCart') || '[]');
const summary = document.getElementById('summary');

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
  localStorage.removeItem('shoppingCart');
}
