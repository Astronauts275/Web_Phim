const Movie = require('../models/movie.model');

// 1. Controller để LẤY DANH SÁCH phim (cho trang chủ, có phân trang)
const getPublicMovies = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12; // Mặc định 12 phim mỗi trang
        const skip = (page - 1) * limit;

        // Chỉ lấy những phim có status là 'published'
        const movies = await Movie.find({ status: 'published' })
            .sort({ createdAt: -1 }) // Sắp xếp phim mới nhất lên đầu
            .skip(skip)
            .limit(limit)
            .select('name slug thumb_url year'); // Chỉ chọn những trường cần thiết cho trang chủ

        const total = await Movie.countDocuments({ status: 'published' });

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

// 2. Controller để LẤY CHI TIẾT một phim (theo slug)
const getMovieBySlug = async (req, res) => {
    try {
        const movie = await Movie.findOne({
            slug: req.params.slug,
            status: 'published',
        }).populate('genres', 'name slug'); // Dùng populate để lấy cả thông tin của thể loại

        if (!movie) {
            return res.status(404).json({ message: 'Không tìm thấy phim.' });
        }

        res.status(200).json({
            message: 'Lấy thông tin phim thành công!',
            data: movie,
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

module.exports = {
    getPublicMovies,
    getMovieBySlug,
};
