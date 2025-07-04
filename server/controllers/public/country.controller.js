// server/controllers/public/country.controller.js
const Country = require('../../models/country.model.js');

// Lấy danh sách tất cả quốc gia công khai
exports.getPublicCountries = async (req, res) => {
    try {
        const countries = await Country.find().sort({ name: 1 });
        res.status(200).json({ success: true, data: countries });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi máy chủ' });
    }
};
