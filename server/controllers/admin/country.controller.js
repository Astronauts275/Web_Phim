// server/controllers/admin/country.controller.js

const Country = require('../../models/country.model.js');

// Hàm helper để tạo slug
const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-') // Thay thế khoảng trắng bằng -
        .replace(/[^\w\-]+/g, '') // Xóa các ký tự không hợp lệ
        .replace(/\-\-+/g, '-') // Thay thế nhiều - bằng một -
        .replace(/^-+/, '') // Bỏ dấu - ở đầu
        .replace(/-+$/, ''); // Bỏ dấu - ở cuối
};

// Lấy danh sách tất cả quốc gia
exports.getAllCountries = async (req, res) => {
    try {
        const searchQuery = req.query.q || '';
        let filter = {};
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'i');
            filter = { $or: [{ name: regex }, { slug: regex }] };
        }
        const countries = await Country.find(filter).sort({ createdAt: -1 });
        res.json({ message: 'Lấy danh sách quốc gia thành công!', data: countries });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

// Tạo quốc gia mới
exports.createCountry = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Tên quốc gia là bắt buộc.' });
        }
        const slug = slugify(name);

        const exists = await Country.findOne({ $or: [{ name }, { slug }] });
        if (exists) {
            return res.status(409).json({ message: 'Tên hoặc slug của quốc gia đã tồn tại.' });
        }

        const country = new Country({ name, slug });
        await country.save();
        res.status(201).json(country);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Cập nhật quốc gia
exports.updateCountry = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        let newSlug;
        if (name) {
            newSlug = slugify(name);
        }

        const country = await Country.findByIdAndUpdate(id, { name, slug: newSlug }, { new: true });
        if (!country) {
            return res.status(404).json({ message: 'Không tìm thấy quốc gia' });
        }
        res.json(country);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Xóa quốc gia
exports.deleteCountry = async (req, res) => {
    try {
        const { id } = req.params;
        const country = await Country.findByIdAndDelete(id);
        if (!country) {
            return res.status(404).json({ message: 'Không tìm thấy quốc gia' });
        }
        res.json({ message: 'Đã xóa quốc gia' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};
