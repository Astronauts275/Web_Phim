const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin/dashboard.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

// @route   GET /api/admin/stats
// @desc    Lấy các số liệu thống kê cho dashboard
// @access  Private/Admin
router.get('/stats', verifyToken, verifyAdmin, adminController.getAdminStats);

module.exports = router;
