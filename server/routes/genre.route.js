const express = require('express');
const router = express.Router();
const genreController = require('../controllers/admin/genre.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

router.use(verifyToken, verifyAdmin);

router.get('/', genreController.getAllGenres);
router.post('/', genreController.createGenre);
router.put('/:id', genreController.updateGenre);
router.delete('/:id', genreController.deleteGenre);

module.exports = router;
