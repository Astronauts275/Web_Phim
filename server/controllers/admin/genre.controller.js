const Genre = require('../../models/genre.model.js');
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

exports.getAllGenres = async (req, res) => {
    try {
        // Lấy từ khóa tìm kiếm 'q' từ query string
        const searchQuery = req.query.q || '';

        // Tạo object filter động
        let filter = {};
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'i');
            // Tìm kiếm trong trường 'name' hoặc 'slug'
            filter = { $or: [{ name: regex }, { slug: regex }] };
        }

        // Dùng filter để tìm và đếm
        const genres = await Genre.find(filter).sort({ createdAt: -1 });

        res.json({ message: 'Lấy danh sách thể loại thành công!', data: genres });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

exports.createGenre = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Tên thể loại là bắt buộc.' });
        }

        const slug = slugify(name); // <-- SỬA LỖI: Tự động tạo slug

        const exists = await Genre.findOne({ $or: [{ name }, { slug }] });
        if (exists) {
            return res.status(409).json({ message: 'Tên hoặc slug của thể loại đã tồn tại.' });
        }

        const genre = new Genre({ name, slug }); // <-- SỬA LỖI: Thêm slug vào
        await genre.save();
        res.status(201).json(genre);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

exports.updateGenre = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        let newSlug;
        if (name) {
            newSlug = slugify(name); // Cập nhật cả slug nếu tên thay đổi
        }

        const genre = await Genre.findByIdAndUpdate(id, { name, slug: newSlug }, { new: true });
        if (!genre) {
            return res.status(404).json({ message: 'Không tìm thấy thể loại' });
        }
        res.json(genre);
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

exports.deleteGenre = async (req, res) => {
    try {
        const { id } = req.params;
        const genre = await Genre.findByIdAndDelete(id);
        if (!genre) {
            return res.status(404).json({ message: 'Không tìm thấy thể loại' });
        }
        res.json({ message: 'Đã xóa thể loại' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};
