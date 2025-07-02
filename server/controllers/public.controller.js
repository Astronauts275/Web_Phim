const Movie = require('../models/movie.model');
const Genre = require('../models/genre.model');

// Lấy danh sách phim công khai (ĐÃ THÊM LOGIC LỌC THEO TYPE)
const getPublicMovies = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;

        const filter = { status: 'published' };
        if (req.query.type) {
            filter.type = req.query.type;
        }

        const [movies, total] = await Promise.all([
            Movie.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).select('name slug thumb_url year'),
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

// SỬA LỖI: Bỏ đi dòng export bị trùng
module.exports = {
    getPublicMovies,
    getMovieBySlug,
    searchMovies,
    getMoviesByGenre,
    getPublicGenres,
    getRecommendedMovies,
    getNewlyUpdatedMovies,
    getHotMovies,
};
