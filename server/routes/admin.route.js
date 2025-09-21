const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin/dashboard.controller.js');
const movieController = require('../controllers/admin/movie.controller.js'); // thêm import
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

// --- Dashboard ---
router.get('/stats', verifyToken, verifyAdmin, adminController.getAdminStats);

// --- Quản lý phim ---
router.use(verifyToken, verifyAdmin); // áp dụng middleware cho tất cả các route dưới đây

router.post('/movies', movieController.createMovie);           // Thêm phim mới
router.get('/movies', movieController.getAdminMovies);         // Lấy danh sách phim
router.put('/movies/:id', movieController.updateMovie);        // Cập nhật phim (bật/tắt banner)
router.delete('/movies/:id', movieController.deleteMovie);     // Xóa phim



module.exports = router;
