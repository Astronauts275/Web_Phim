const express = require('express');
const router = express.Router();
const movieController = require('../controllers/admin/movie.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

// Áp dụng middleware cho tất cả các route trong file này
router.use(verifyToken, verifyAdmin);

router.post('/', movieController.createMovie);
router.get('/', movieController.getAdminMovies);
router.put('/:id', movieController.updateMovie);
router.delete('/:id', movieController.deleteMovie);

module.exports = router;
