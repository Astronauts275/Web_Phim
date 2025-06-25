const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { registerUser,loginUser, getMe } = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');
// @route   POST /api/auth/register
// @desc    Đăng ký người dùng mới
// @access  Public
router.post(
    '/register',
    [
        // Thêm các middleware để validate dữ liệu đầu vào
        check('username', 'Username là bắt buộc và phải có ít nhất 3 ký tự.').not().isEmpty().isLength({ min: 3 }),
        check('email', 'Vui lòng nhập một email hợp lệ.').isEmail(),
        check('password', 'Mật khẩu phải có ít nhất 6 ký tự.').isLength({ min: 6 })
    ],
    registerUser
);

// --- Route cho Đăng nhập ---
// @route   POST /api/auth/login
// @desc    Đăng nhập người dùng
// @access  Public
router.post(
    '/login',
    [
        check('email', 'Email là bắt buộc.').isEmail(),
        check('password', 'Mật khẩu là bắt buộc.').not().isEmpty()
    ],
    loginUser
);

// ROUTE MỚI ĐƯỢC BẢO VỆ
// @route   GET /api/auth/me
// @desc    Lấy thông tin user đang đăng nhập
// @access  Private
router.get('/me', verifyToken, getMe);

module.exports = router;