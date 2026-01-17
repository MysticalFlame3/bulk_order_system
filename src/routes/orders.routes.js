const express = require('express');
const router = express.Router();
const controller = require('../controllers/orders.controller');

router.get('/unassigned', controller.getUnassigned);

module.exports = router;
