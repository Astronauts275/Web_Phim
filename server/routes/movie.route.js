const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movie.controller');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware');

router.use(verifyToken, verifyAdmin);

router.post('/', movieController.createMovie);
router.get('/', movieController.getAdminMovies);
router.put('/:id', movieController.updateMovie);
router.delete('/:id', movieController.deleteMovie);
// Public routes
router.get('/movies', movieController.getPublicMovies); // lọc phim trang chủ
router.get('/movies/:slug', movieController.getMovieBySlug); // chi tiết phim

module.exports = router;
