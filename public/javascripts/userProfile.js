import { getJSON, postJSON } from './api.js';

const usernameEl = document.getElementById('username');
const useremailEl = document.getElementById('useremail');
const userphoneEl = document.getElementById('userphone');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');
const phoneInput = document.getElementById('phoneInput');
const savedEl = document.getElementById('saved');

function renderProfile(user) {
  usernameEl.textContent = 'First & Last Name: ' + (user.name || '');
  useremailEl.textContent = 'Email Address: ' + (user.email || '');
  userphoneEl.textContent = 'Phone Number: ' + (user.phone || '');
  nameInput.value = user.name || '';
  emailInput.value = user.email || '';
  phoneInput.value = user.phone || '';
}

async function loadProfile() {
  const user = await getJSON('/api/profile?userId=1');
  renderProfile(user);
}

async function saveProfile() {
  const updated = await postJSON('/api/profile', {
    userId: 1,
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim()
  });
  renderProfile(updated);
  savedEl.textContent = 'Profile information saved successfully!';
}

document.getElementById('saveProfile').addEventListener('click', saveProfile);
loadProfile();
