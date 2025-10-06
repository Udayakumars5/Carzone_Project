const express = require('express');
const appserver = express();

appserver.use('/car', require('./Route/CarRoute'));

module.exports = appserver;