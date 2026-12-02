var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// add this line BEFORE var indexRouter = require('./routes/index');
var env = require('dotenv').config();

var indexRouter = require('./routes/index');
var itemsRouter = require('./routes/items'); // new for shopping items
var profileRouter = require('./routes/profile'); // new for user profile

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/', itemsRouter);
app.use('/api/profile', profileRouter);

module.exports = app;
