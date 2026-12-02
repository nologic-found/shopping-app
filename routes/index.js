var express = require('express');
var path = require('path');
var router = express.Router();

const pageMap = {
  '/': 'shoppingHomePage.html',
  '/home': 'shoppingHomePage.html',
  '/list': 'shoppingList.html',
  '/shopping': 'shoppingPage.html',
  '/profile': 'userProfile.html',
  '/checkout': 'checkout.html'
};

/* GET home page and app pages. */
Object.entries(pageMap).forEach(([route, file]) => {
  router.get(route, function(req, res) {
    res.sendFile(path.join(__dirname, '..', 'public', file));
  });
});

module.exports = router;
