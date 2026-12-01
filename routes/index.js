const express = require('express');
const path = require('path');
const router = express.Router();

const pageMap = {
  '/': 'shoppingHomePage.html',
  '/home': 'shoppingHomePage.html',
  '/list': 'shoppingList.html',
  '/shopping': 'shoppingPage.html',
  '/profile': 'userProfile.html',
  '/checkout': 'checkout.html'
};

Object.entries(pageMap).forEach(([route, file]) => {
  router.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', file));
  });
});

module.exports = router;
