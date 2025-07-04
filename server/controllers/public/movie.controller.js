const Movie = require('../../models/movie.model.js');

// Lấy danh sách phim công khai
const getPublicMovies = async (req, res) => {
    try {
        const { keyword, genre, country, year, type, sort_by, page = 1, limit = 12 } = req.query;

        const filter = { status: 'published' };

        if (keyword) {
            filter.name = { $regex: keyword, $options: 'i' };
        }

        if (country) {
            filter.country = country;
        }

        if (year) {
            filter.year = Number(year);
        }

        if (type) {
            filter.type = type;
        }

        if (genre) {
            filter.genres = genre; // hoặc: { $in: [genre] } nếu cần nhiều genre
        }

        let sort = { createdAt: -1 };
        if (sort_by === 'views_desc') sort = { views: -1 };
        if (sort_by === 'year_desc') sort = { year: -1 };

        const movies = await Movie.find(filter)
            .populate('genres')
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Movie.countDocuments(filter);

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

// Lấy chi tiết một phim (Thêm logic tăng view)
const getMovieBySlug = async (req, res) => {
    try {
        const movie = await Movie.findOneAndUpdate(
            { slug: req.params.slug, status: 'published' },
            { $inc: { views: 1 } }, // Tăng lượt xem lên 1
            { new: true } // Trả về document sau khi đã cập nhật
        ).populate('genres', 'name slug');

        if (!movie) {
            return res.status(404).json({ message: 'Không tìm thấy phim.' });
        }
        res.status(200).json({ message: 'Lấy thông tin phim thành công!', data: movie });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Tìm kiếm phim
const searchMovies = async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.status(200).json({ message: 'Vui lòng nhập từ khóa tìm kiếm.', data: [] });
        }
        const searchRegex = new RegExp(query, 'i');
        const movies = await Movie.find({
            $or: [{ name: searchRegex }, { origin_name: searchRegex }],
            status: 'published',
        })
            .limit(20)
            .select('name slug thumb_url year');
        res.status(200).json({
            message: `Tìm thấy ${movies.length} kết quả cho từ khóa '${query}'.`,
            data: movies,
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// Lấy danh sách phim được đề xuất
const getRecommendedMovies = async (req, res) => {
    try {
        const movies = await Movie.find({ isRecommended: true, status: 'published' }).sort({ updatedAt: -1 }).limit(12);
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy danh sách phim mới cập nhật (trong 24h qua)
const getNewlyUpdatedMovies = async (req, res) => {
    try {
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const movies = await Movie.find({
            status: 'published',
            updatedAt: { $gte: twentyFourHoursAgo },
        })
            .sort({ updatedAt: -1 })
            .limit(12)
            .select('name slug thumb_url year');

        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Lấy danh sách phim hot (nhiều lượt xem nhất)
const getHotMovies = async (req, res) => {
    try {
        const movies = await Movie.find({ status: 'published' })
            .sort({ views: -1 }) // Sắp xếp theo lượt xem giảm dần
            .limit(5)
            .select('name slug thumb_url year');

        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getPublicMovies,
    getMovieBySlug,
    searchMovies,
    getRecommendedMovies,
    getNewlyUpdatedMovies,
    getHotMovies,
};
