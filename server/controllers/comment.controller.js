const Comment = require('../models/comment.model.js');
const Movie = require('../models/movie.model.js');
const mongoose = require('mongoose');

// Hàm helper để tính toán và cập nhật rating
const updateMovieRating = async (movieId) => {
    try {
        const stats = await Comment.aggregate([
            { $match: { movie: new mongoose.Types.ObjectId(movieId) } },
            { $group: { _id: '$movie', averageRating: { $avg: '$rating' }, ratingCount: { $sum: 1 } } },
        ]);

        if (stats.length > 0) {
            const { averageRating, ratingCount } = stats[0];
            await Movie.findByIdAndUpdate(movieId, {
                averageRating: averageRating.toFixed(1), // Làm tròn đến 1 chữ số thập phân
                ratingCount: ratingCount,
            });
        }
    } catch (error) {
        console.error('Lỗi khi cập nhật rating cho phim:', error);
    }
};

// [Public] Tạo một bình luận mới
exports.createComment = async (req, res) => {
    try {
        const { content, rating } = req.body;
        const { movieId } = req.params;
        const userId = req.user.id; // Lấy từ middleware verifyToken

        if (!content || !rating) {
            return res.status(400).json({ message: 'Nội dung và đánh giá là bắt buộc.' });
        }

        const newComment = new Comment({
            content,
            rating,
            movie: movieId,
            user: userId,
        });
        await newComment.save();
        // Populate để lấy thông tin user ngay lập tức
        await newComment.populate('user', 'username avatar');
        updateMovieRating(movieId);
        res.status(201).json({ message: 'Gửi bình luận thành công!', data: newComment });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// [Public] Lấy tất cả bình luận của một phim với phân trang
exports.getCommentsByMovie = async (req, res) => {
    try {
        const { movieId } = req.params;
        const page = parseInt(req.query.page) || 1; // Trang hiện tại, mặc định là 1
        const limit = parseInt(req.query.limit) || 5; // Số lượng mỗi trang, mặc định là 5
        const startIndex = (page - 1) * limit;

        const total = await Comment.countDocuments({ movie: movieId, status: 'approved' });
        const comments = await Comment.find({ movie: movieId, status: 'approved' })
            .populate('user', 'username avatar')
            .sort({ createdAt: -1 })
            .skip(startIndex)
            .limit(limit);

        res.status(200).json({
            data: comments,
            total,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// [Admin] Lấy tất cả bình luận để quản lý
exports.getAllCommentsForAdmin = async (req, res) => {
    try {
        const comments = await Comment.find()
            .populate('user', 'username')
            .populate('movie', 'name slug')
            .sort({ createdAt: -1 });
        res.status(200).json({ data: comments });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// [Admin] Xóa một bình luận
exports.deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const comment = await Comment.findById(commentId);
        if (!comment) return res.status(404).json({ message: 'Không tìm thấy bình luận.' });

        const movieId = comment.movie;
        await Comment.findByIdAndDelete(commentId);

        // Cập nhật lại rating sau khi xóa
        updateMovieRating(movieId);

        res.status(200).json({ message: 'Xóa bình luận thành công.' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};
