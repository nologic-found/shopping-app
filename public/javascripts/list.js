import { getJSON, postJSON } from './fetchHelper.js';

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
    li.classList.toggle('bought'); // click to check off
  });

  li.addEventListener('dblclick', async () => {
    await postJSON(`/items/${item.item_id}/delete`);
    li.remove(); // double-click to delete
  });

  return li;
}

async function loadItems() {
  const listId = listSelect.value || 1;
  try {
    const items = await getJSON(`/api/items?listId=${listId}`);
    list.innerHTML = '';
    items.forEach((item) => list.appendChild(createItemElement(item)));
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function loadLists() {
  try {
    const lists = await getJSON('/api/lists');
    listSelect.innerHTML = '';
    lists.forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.list_id;
      opt.textContent = `${l.list_name} (${l.user_name})`;
      listSelect.appendChild(opt);
    });
    await loadItems();
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function addItem() {
  const text = input.value.trim(); // to remove spaces
  if (!text) return;
  try {
    await postJSON('/items', {
      name: text,
      quantity: parseInt(qtyInput.value, 10) || 1,
      listId: parseInt(listSelect.value, 10) || 1
    });
    input.value = ''; // clear the input field so the user can add another item
    qtyInput.value = 1;
    await loadItems();
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

// for more functionality, here one way to add, when the user click the add button the item will be added
document.getElementById('add').addEventListener('click', addItem);
// the second when the user click enter key, to make it easier and faster to use.
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addItem(); });
listSelect.addEventListener('change', loadItems);
loadLists();
