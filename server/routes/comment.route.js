// server/routes/comment.route.js

const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

// --- PUBLIC ROUTES ---
// Lấy bình luận của một phim, không cần đăng nhập
router.get('/movie/:movieId', commentController.getCommentsByMovie);

// --- USER ROUTES (CẦN ĐĂNG NHẬP) ---
// Tạo bình luận mới, chỉ cần đăng nhập
router.post('/movie/:movieId', verifyToken, commentController.createComment);

// --- ADMIN ROUTES (CẦN QUYỀN ADMIN) ---
// Lấy tất cả bình luận
router.get('/admin', verifyToken, verifyAdmin, commentController.getAllCommentsForAdmin);
// Xóa một bình luận
router.delete('/admin/:commentId', verifyToken, verifyAdmin, commentController.deleteComment);

module.exports = router;
