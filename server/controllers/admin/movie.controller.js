const Movie = require('../../models/movie.model.js');

const createMovie = async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        await newMovie.save();
        res.status(201).json({ message: 'Thêm phim mới thành công!', data: newMovie });
    } catch (error) {
        res.status(400).json({ message: 'Lỗi khi thêm phim', error: error.message });
    }
};

const getAdminMovies = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const searchQuery = req.query.q || '';
        let filter = {};
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'i');
            filter = { $or: [{ name: regex }, { origin_name: regex }] };
        }
        const [movies, total] = await Promise.all([
            Movie.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
            Movie.countDocuments(filter),
        ]);
        res.status(200).json({
            message: 'Lấy danh sách phim thành công!',
            data: movies,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalItems: total,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

const updateMovie = async (req, res) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedMovie) return res.status(404).json({ message: 'Không tìm thấy phim.' });
        res.status(200).json({ message: 'Cập nhật phim thành công!', data: updatedMovie });
    } catch (error) {
        res.status(400).json({ message: 'Lỗi khi cập nhật phim', error: error.message });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
        if (!deletedMovie) return res.status(404).json({ message: 'Không tìm thấy phim.' });
        res.status(200).json({ message: 'Xóa phim thành công!' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

module.exports = { createMovie, getAdminMovies, updateMovie, deleteMovie };
