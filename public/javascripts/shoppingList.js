import { getJSON, postJSON } from './api.js';

const input = document.getElementById('input');
const qtyInput = document.getElementById('qty');
const list = document.getElementById('list');
const listSelect = document.getElementById('listSelect');

function createItemElement(item) {
  const li = document.createElement('li');
  li.textContent = `${item.item_name} (x${item.quantity})`;
  if (item.is_purchased) li.classList.add('bought');

  li.addEventListener('click', async () => {
    await postJSON(`/items/${item.item_id}/toggle`);
    li.classList.toggle('bought');
  });

  li.addEventListener('dblclick', async () => {
    await postJSON(`/items/${item.item_id}/delete`);
    li.remove();
  });

  return li;
}

async function loadItems() {
  const listId = listSelect.value || 1;
  const items = await getJSON(`/api/items?listId=${listId}`);
  list.innerHTML = '';
  items.forEach((item) => list.appendChild(createItemElement(item)));
}

async function loadLists() {
  const lists = await getJSON('/api/lists');
  listSelect.innerHTML = '';
  lists.forEach((l) => {
    const opt = document.createElement('option');
    opt.value = l.list_id;
    opt.textContent = `${l.list_name} (${l.user_name})`;
    listSelect.appendChild(opt);
  });
  await loadItems();
}

async function addItem() {
  const text = input.value.trim();
  if (!text) return;
  await postJSON('/items', {
    name: text,
    quantity: parseInt(qtyInput.value, 10) || 1,
    listId: parseInt(listSelect.value, 10) || 1
  });
  input.value = '';
  qtyInput.value = 1;
  await loadItems();
}

document.getElementById('add').addEventListener('click', addItem);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addItem(); });
listSelect.addEventListener('change', loadItems);
loadLists();
