const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/admin.controller.js');

router.get('/stats', getAdminStats);

module.exports = router;
