import { getJSON, postJSON } from './fetchHelper.js';

const profileHeading = document.getElementById('profileHeading');
const usernameDisplay = document.getElementById('usernameDisplay');
const usernameEl = document.getElementById('username');
const userpreferEl = document.getElementById('userprefer');
const useremailEl = document.getElementById('useremail');
const userphoneEl = document.getElementById('userphone');
const nameInput = document.getElementById('nameInput');
const preferInput = document.getElementById('preferInput');
const emailInput = document.getElementById('emailInput');
const phoneInput = document.getElementById('phoneInput');
const savedEl = document.getElementById('saved');

function renderProfile(user) {
  const greetingName = user.prefer || user.fullname || user.username || 'User';
  profileHeading.textContent = `Profile - Hello, ${greetingName}!`;
  usernameDisplay.textContent = 'Username: ' + (user.username || '');
  usernameEl.textContent = 'First & Last Name: ' + (user.fullname || '');
  userpreferEl.textContent = 'Preferred Name: ' + (user.prefer || '');
  useremailEl.textContent = 'Email Address: ' + (user.email || '');
  userphoneEl.textContent = 'Phone Number: ' + (user.phone || '');
  nameInput.value = user.fullname || '';
  preferInput.value = user.prefer || '';
  emailInput.value = user.email || '';
  phoneInput.value = user.phone || '';
}

async function loadProfile() {
  try {
    const user = await getJSON('/api/profile');
    renderProfile(user);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

// Code to save the user's profile information
async function saveProfile() {
  try {
    const updated = await postJSON('/api/profile', {
      fullname: nameInput.value.trim(),
      prefer: preferInput.value.trim(),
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
