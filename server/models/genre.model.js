const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String, // đây là đường dẫn hoặc URL ảnh
        default: '/genres/default.jpg' // nếu chưa có ảnh thì dùng ảnh mặc định
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Genre', genreSchema);
