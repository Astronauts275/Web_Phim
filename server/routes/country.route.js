// server/routes/country.route.js

const express = require('express');
const router = express.Router();
const countryController = require('../controllers/admin/country.controller.js');
const { verifyToken, verifyAdmin } = require('../middleware/auth.middleware.js');

// Áp dụng middleware xác thực quyền Admin cho tất cả các route bên dưới
router.use(verifyToken, verifyAdmin);

router.get('/', countryController.getAllCountries);
router.post('/', countryController.createCountry);
router.put('/:id', countryController.updateCountry);
router.delete('/:id', countryController.deleteCountry);

module.exports = router;
