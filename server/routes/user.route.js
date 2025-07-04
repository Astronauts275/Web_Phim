const express = require('express');
const router = express.Router();
const userController = require('../controllers/admin/user.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

router.use(verifyToken, verifyAdmin);

router.get('/', userController.getAllUsers);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
