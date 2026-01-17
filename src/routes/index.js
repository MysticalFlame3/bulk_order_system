const express = require('express');
const router = express.Router();

const orderRoutes = require('./orders.routes');
const courierRoutes = require('./couriers.routes');
const assignmentRoutes = require('./assignments.routes');

router.use('/orders', orderRoutes);
router.use('/couriers', courierRoutes);
router.use('/assignments', assignmentRoutes);

module.exports = router;
