const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
    {
        // Nội dung bình luận
        content: {
            type: String,
            required: true,
            trim: true,
        },
        // Số sao đánh giá
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        // Tham chiếu đến bộ phim được bình luận
        movie: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Movie',
            required: true,
        },
        // Tham chiếu đến người dùng đã viết bình luận
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        // Trạng thái của bình luận (để admin có thể duyệt)
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'approved', // Mặc định là duyệt luôn cho đơn giản
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Comment', commentSchema);
