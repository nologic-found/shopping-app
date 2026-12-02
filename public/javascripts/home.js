// Code to navigate to each subsystem page
const routes = {
  edit: '/list',
  goShop: '/shop',
  userProfile: '/profile'
};

Object.entries(routes).forEach(([id, path]) => {
  document.getElementById(id).addEventListener('click', () => {
    window.location.href = path;
  });
});
