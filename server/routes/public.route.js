const express = require('express');
const router = express.Router();

// SỬA LỖI 1: Import thêm hàm `getPublicGenres`
const publicController = require('../controllers/public.controller');

// --- CÁC ROUTE CHO PHIM ---
router.get('/movies', publicController.getPublicMovies);
router.get('/movies/recommended', publicController.getRecommendedMovies);
router.get('/movies/newly-updated', publicController.getNewlyUpdatedMovies);
router.get('/movies/hot', publicController.getHotMovies);
router.get('/movies/:slug', publicController.getMovieBySlug);
router.get('/search', publicController.searchMovies);
// --- CÁC ROUTE CHO THỂ LOẠI ---
router.get('/genres/:genreSlug/movies', publicController.getMoviesByGenre);

// SỬA LỖI 2: Thêm Route mới để lấy tất cả thể loại
// @route   GET /api/public/genres
// @desc    Lấy tất cả thể loại công khai
// @access  Public
router.get('/genres', publicController.getPublicGenres);

module.exports = router;
