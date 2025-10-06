const express = require('express')
const{Router} = express
const appserver = Router()

const {create,} = require('../Controller/Controller')

appserver.post('/create', create)


module.exports = appserver  