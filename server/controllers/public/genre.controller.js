const Movie = require('../../models/movie.model.js');
const Genre = require('../../models/genre.model.js');

// Lấy danh sách phim theo thể loại (ĐÃ THÊM PHÂN TRANG)
const getMoviesByGenre = async (req, res) => {
    try {
        const { genreSlug } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;

        const genre = await Genre.findOne({ slug: genreSlug });
        if (!genre) {
            return res.status(404).json({ message: 'Không tìm thấy thể loại.' });
        }

        const filter = { genres: genre._id, status: 'published' };

        const [movies, total] = await Promise.all([
            Movie.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).select('name slug thumb_url year'),
            Movie.countDocuments(filter),
        ]);

        res.json({
            message: `Lấy phim thuộc thể loại '${genre.name}' thành công!`,
            data: {
                genre,
                movies,
                pagination: {
                    currentPage: page,
                    totalPages: Math.ceil(total / limit),
                    totalItems: total,
                },
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

// Lấy danh sách tất cả thể loại
const getPublicGenres = async (req, res) => {
    try {
        const genres = await Genre.find().sort({ name: 1 });
        res.status(200).json({ message: 'Lấy danh sách thể loại thành công!', data: genres });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

module.exports = {
    getMoviesByGenre,
    getPublicGenres,
};
