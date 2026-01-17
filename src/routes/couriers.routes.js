const express = require('express');
const router = express.Router();
const controller = require('../controllers/couriers.controller');

router.get('/available', controller.getAvailable);

module.exports = router;
