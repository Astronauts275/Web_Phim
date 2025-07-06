const express = require('express');
const router = express.Router();

// Require từ 2 controller public mới
const movieController = require('../controllers/public/movie.controller.js');
const genreController = require('../controllers/public/genre.controller.js');
const countryController = require('../controllers/public/country.controller.js');
// const { rateMovie } = require('../controllers/public/movie.controller.js');
// const { verifyToken } = require('../middleware/auth.middleware.js');

// --- CÁC ROUTE CHO PHIM ---
router.get('/movies', movieController.getPublicMovies);
router.get('/movies/recommended', movieController.getRecommendedMovies);
router.get('/movies/newly-updated', movieController.getNewlyUpdatedMovies);
router.get('/movies/hot', movieController.getHotMovies);
router.get('/movies/banner', movieController.getBannerMovies);
router.get('/movies/:slug', movieController.getMovieBySlug);
router.get('/search', movieController.searchMovies);

// --- CÁC ROUTE CHO THỂ LOẠI ---
router.get('/genres', genreController.getPublicGenres);
router.get('/genres/:genreSlug/movies', genreController.getMoviesByGenre);

// --- CÁC ROUTE CHO QUỐC GIA ---
router.get('/countries', countryController.getPublicCountries);

// // Đánh giá phim
// router.post('/movies/:movieId/rate', verifyToken, rateMovie);
module.exports = router;
