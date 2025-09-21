const Movie = require('../../models/movie.model.js');

// Lấy danh sách phim công khai (có lọc và sắp xếp)
const getPublicMovies = async (req, res) => {
    try {
        const { genre, country, year, type, sort_by, page = 1, limit = 18 } = req.query;
        const filter = { status: 'published' };

        if (type) filter.type = type;
        if (genre) filter.genres = genre;
        if (country) filter.country = country;
        if (year) filter.year = year;

        let sort = { updatedAt: -1 };
        if (sort_by === 'views_desc') sort = { views: -1 };
        if (sort_by === 'year_desc') sort = { year: -1 };

        const [movies, total] = await Promise.all([
            Movie.find(filter)
                .sort(sort)
                .skip((page - 1) * limit)
                .limit(Number(limit))
                .populate('country', 'name slug')
                .populate('genres', 'name slug'),
            Movie.countDocuments(filter),
        ]);

        res.json({
            data: movies,
            pagination: {
                page: Number(page),
                totalPages: Math.ceil(total / limit),
                totalItems: total,
            },
        });
    } catch (err) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: err.message });
    }
};

// Lấy chi tiết một phim
const getMovieBySlug = async (req, res) => {
    try {
        const movie = await Movie.findOneAndUpdate(
            { slug: req.params.slug, status: 'published' },
            { $inc: { views: 1 } },
            { new: true }   
        )
            .populate('genres', 'name slug')
            .populate('country', 'name slug');
        if (!movie) return res.status(404).json({ message: 'Không tìm thấy phim.' });
        res.status(200).json({ data: movie });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Tìm kiếm phim
const searchMovies = async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) return res.status(200).json({ data: [] });
        const searchRegex = new RegExp(query, 'i');
        const movies = await Movie.find({
            $or: [{ name: searchRegex }, { origin_name: searchRegex }],
            status: 'published',
        }).limit(20);
        res.status(200).json({ data: movies });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Lấy danh sách phim được đề xuất
const getRecommendedMovies = async (req, res) => {
    try {
        const movies = await Movie.find({ isRecommended: true, status: 'published' }).sort({ updatedAt: -1 }).limit(10);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy danh sách phim mới cập nhật
const getNewlyUpdatedMovies = async (req, res) => {
    try {
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const movies = await Movie.find({
            status: 'published',
            updatedAt: { $gte: twentyFourHoursAgo },
        })
            .sort({ updatedAt: -1 })
            .limit(15);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy danh sách phim hot
const getHotMovies = async (req, res) => {
    try {
        const movies = await Movie.find({ status: 'published' }).sort({ views: -1 }).limit(10);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy phim cho banner
const getBannerMovies = async (req, res) => {
    try {
        const movies = await Movie.find({ isOnBanner: true, status: 'published' })
            .sort({ updatedAt: -1 })
            .limit(5)
            .populate('country', 'name slug')
            .populate('genres', 'name slug');
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// const rateMovie = async (req, res) => {
//     try {
//         const { rating } = req.body;
//         const { movieId } = req.params;

//         if (!rating || rating < 1 || rating > 5) {
//             return res.status(400).json({ message: 'Điểm đánh giá không hợp lệ (phải từ 1 đến 5).' });
//         }

//         const movie = await Movie.findById(movieId);
//         if (!movie) {
//             return res.status(404).json({ message: 'Không tìm thấy phim.' });
//         }

//         // Tính toán lại averageRating
//         const newRatingCount = movie.ratingCount + 1;
//         const newAverageRating = (movie.averageRating * movie.ratingCount + rating) / newRatingCount;

//         movie.ratingCount = newRatingCount;
//         movie.averageRating = newAverageRating;

//         await movie.save();

//         res.status(200).json({ message: 'Đánh giá thành công', averageRating: movie.averageRating });
//     } catch (err) {
//         res.status(500).json({ message: 'Lỗi máy chủ', error: err.message });
//     }
// };

module.exports = {
    getPublicMovies,
    getMovieBySlug,
    searchMovies,
    getRecommendedMovies,
    getNewlyUpdatedMovies,
    getHotMovies,
    getBannerMovies,
    // rateMovie,
};
