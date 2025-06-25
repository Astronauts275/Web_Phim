const express = require('express');
const router = express.Router();
const genreController = require('../controllers/genre.controller');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware');

// Route này nên là public, nhưng hiện tại đang được gắn vào /admin/genres
// Chúng ta sẽ tách ra sau nếu cần.
router.get('/', genreController.getAllGenres);

// Các route yêu cầu quyền Admin
router.post('/', verifyToken, verifyAdmin, genreController.createGenre);

// SỬA LỖI: Thêm /:id vào route PUT
router.put('/:id', verifyToken, verifyAdmin, genreController.updateGenre);

router.delete('/:id', verifyToken, verifyAdmin, genreController.deleteGenre);

module.exports = router;
