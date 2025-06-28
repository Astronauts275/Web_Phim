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

// --- HÀM MỚI ĐỂ TÌM KIẾM PHIM ---
const searchMovies = async (req, res) => {
    try {
        // Lấy từ khóa tìm kiếm 'q' từ query string trên URL
        const query = req.query.q;

        if (!query) {
            // Nếu không có từ khóa, trả về mảng rỗng
            return res.status(200).json({ message: 'Vui lòng nhập từ khóa tìm kiếm.', data: [] });
        }

        // Tạo một biểu thức chính quy (regex) từ từ khóa
        // 'i' có nghĩa là không phân biệt chữ hoa, chữ thường
        const searchRegex = new RegExp(query, 'i');

        // Tìm các phim có trường 'name' hoặc 'origin_name' khớp với regex
        const movies = await Movie.find({
            $or: [{ name: searchRegex }, { origin_name: searchRegex }],
            status: 'published', // Chỉ tìm trong các phim đã công khai
        })
            .limit(20) // Giới hạn 20 kết quả để tránh quá tải
            .select('name slug thumb_url year'); // Chỉ lấy các trường cần thiết

        res.status(200).json({
            message: `Tìm thấy ${movies.length} kết quả cho từ khóa '${query}'.`,
            data: movies,
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

module.exports = {
    getPublicMovies,
    getMovieBySlug,
    searchMovies,
};
