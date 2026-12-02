var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser'); // not using that yet
var logger = require('morgan');

// add this line BEFORE requiring routes
var env = require('dotenv').config();

var pageRouter = require('./routes/pageRoutes'); // new for HTML page routes
var listApiRouter = require('./routes/listApi'); // new for shopping list API
var profileApiRouter = require('./routes/profileApi'); // new for user profile API

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', pageRouter);
app.use('/', listApiRouter);
app.use('/api/profile', profileApiRouter);

module.exports = app;
