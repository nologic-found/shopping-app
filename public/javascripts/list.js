import { getJSON, postJSON } from './fetchHelper.js';

const input = document.getElementById('input');
const qtyInput = document.getElementById('qty');
const list = document.getElementById('list');
const listSelect = document.getElementById('listSelect');
const newListName = document.getElementById('newListName');
const listMessage = document.getElementById('listMessage');
const addBtn = document.getElementById('add');
const renameListBtn = document.getElementById('renameListBtn');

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
  const listId = listSelect.value;
  if (!listId) {
    list.innerHTML = '';
    return;
  }
  try {
    const items = await getJSON(`/api/items?listId=${listId}`);
    list.innerHTML = '';
    items.forEach((item) => list.appendChild(createItemElement(item)));
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function loadLists(selectedId) {
  try {
    const lists = await getJSON('/api/lists');
    listSelect.innerHTML = '';
    if (lists.length === 0) {
      listMessage.textContent = 'No lists yet. Enter a name above to create your first list.';
      addBtn.disabled = true;
      renameListBtn.disabled = true;
      list.innerHTML = '';
      return;
    }

    listMessage.textContent = '';
    addBtn.disabled = false;
    renameListBtn.disabled = false;

    lists.forEach((l) => {
      const opt = document.createElement('option');
      opt.value = l.list_id;
      opt.textContent = `${l.list_name} (${l.username})`;
      listSelect.appendChild(opt);
    });

    if (selectedId) {
      listSelect.value = selectedId;
    }
    await loadItems();
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function createList() {
  const name = newListName.value.trim();
  if (!name) return;
  try {
    const created = await postJSON('/api/lists', { listName: name });
    newListName.value = '';
    await loadLists(created.list_id);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function renameList() {
  const listId = listSelect.value;
  if (!listId) return;
  const newName = prompt('Enter a new name for this list:');
  if (!newName || !newName.trim()) return;
  try {
    await postJSON(`/api/lists/${listId}/rename`, { listName: newName.trim() });
    await loadLists(listId);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

async function addItem() {
  const text = input.value.trim(); // to remove spaces
  if (!text || !listSelect.value) return;
  try {
    await postJSON('/items', {
      name: text,
      quantity: parseInt(qtyInput.value, 10) || 1,
      listId: parseInt(listSelect.value, 10)
    });
    input.value = ''; // clear the input field so the user can add another item
    qtyInput.value = 1;
    await loadItems();
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

document.getElementById('createListBtn').addEventListener('click', createList);
newListName.addEventListener('keydown', (e) => { if (e.key === 'Enter') createList(); });
renameListBtn.addEventListener('click', renameList);

// for more functionality, here one way to add, when the user click the add button the item will be added
addBtn.addEventListener('click', addItem);
// the second when the user click enter key, to make it easier and faster to use.
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addItem(); });
listSelect.addEventListener('change', loadItems);
loadLists();
