const express = require('express');
const router = express.Router();

const { GetCarDetails, CreateCar, GetAllCarDetails } = require('../Controller/Getcarcontroll');

router.post('/CreateCar', CreateCar);
router.get('/GetCarDetails', GetCarDetails);
router.get('/GetAllCarDetails', GetAllCarDetails);

module.exports = router;