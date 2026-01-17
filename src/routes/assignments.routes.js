const express = require('express');
const router = express.Router();
const controller = require('../controllers/assignments.controller');

router.post('/bulk', controller.bulkAssign);
router.get('/jobs/:jobId', controller.getJobStatus);

module.exports = router;
