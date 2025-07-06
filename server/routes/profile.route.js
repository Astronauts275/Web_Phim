// server/routes/profile.route.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller.js');
const { verifyToken } = require('../middleware/auth.middleware.js');

// @route   PUT /api/profile/me
// @desc    Người dùng tự cập nhật thông tin (vd: avatar)
// @access  Private
router.put('/me', verifyToken, authController.updateMyProfile);

// @route   PUT /api/profile/me/change-password
// @desc    Người dùng tự đổi mật khẩu
// @access  Private
router.put('/me/change-password', verifyToken, authController.changeMyPassword);

// @route   GET /api/profile/me/favorites
// @desc    Lấy danh sách phim yêu thích của người dùng
// @access  Private
router.get('/me/favorites', verifyToken, authController.getFavoriteMovies);

// @route   POST /api/profile/me/favorites/:movieId
// @desc    Thêm một phim vào danh sách yêu thích
// @access  Private
router.post('/me/favorites/:movieId', verifyToken, authController.addFavoriteMovie);

// @route   DELETE /api/profile/me/favorites/:movieId
// @desc    Xóa một phim khỏi danh sách yêu thích
// @access  Private
router.delete('/me/favorites/:movieId', verifyToken, authController.removeFavoriteMovie);

module.exports = router;
