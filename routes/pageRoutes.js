var express = require('express');
var path = require('path');
var router = express.Router();

function loggedIn(req, res, next) {
  if (req.user) {
    return next();
  }
  res.redirect('/users/login');
}

router.get('/', function(req, res) {
    if (req.user) {
        return res.redirect('/home');
    }
    res.redirect('/users/login');
});

const pageMap = {
  '/home': 'home.html',
  '/list': 'list.html',
  '/shop': 'shop.html',
  '/shopping': 'shop.html',
  '/profile': 'profile.html',
  '/checkout': 'checkout.html'
};

/* GET home page and app pages. */
Object.entries(pageMap).forEach(([route, file]) => {
  router.get(route, loggedIn, function(req, res) {
    res.sendFile(path.join(__dirname, '..', 'public', file));
  });
});

module.exports = router;
