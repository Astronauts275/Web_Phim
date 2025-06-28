const express = require('express');
const router = express.Router();
const publicController = require('../controllers/public.controller');

// @route   GET /api/public/movies
// @desc    Lấy danh sách phim công khai, có phân trang
// @access  Public
router.get('/movies', publicController.getPublicMovies);

// @route   GET /api/public/movies/:slug
// @desc    Lấy chi tiết một phim theo slug
// @access  Public
router.get('/movies/:slug', publicController.getMovieBySlug);

// --- ROUTE MỚI CHO TÌM KIẾM ---
// @route   GET /api/public/search
// @desc    Tìm kiếm phim theo tên
// @access  Public
router.get('/search', publicController.searchMovies);

module.exports = router;
