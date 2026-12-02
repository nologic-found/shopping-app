import { getJSON, postJSON } from './fetchHelper.js';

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
  try {
    const user = await getJSON('/api/profile?userId=1');
    renderProfile(user);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

// Code to save the user's profile information
async function saveProfile() {
  try {
    const updated = await postJSON('/api/profile', {
      userId: 1,
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim()
    });
    renderProfile(updated);
    savedEl.textContent = 'Profile information saved successfully!';
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

document.getElementById('saveProfile').addEventListener('click', saveProfile);
loadProfile();
