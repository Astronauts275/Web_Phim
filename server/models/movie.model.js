const mongoose = require('mongoose');

// Đây là cấu trúc cho từng tập phim, nằm bên trong mảng server_data
const episodeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true },
    video_url: { type: String, required: true },
});

// Đây là cấu trúc cho mỗi server (ví dụ: Vietsub, Thuyết Minh)
const serverSchema = new mongoose.Schema({
    server_name: { type: String, required: true },
    server_data: [episodeSchema], // một server có nhiều tập phim
});

// Đây là Schema chính cho một bộ phim
const movieSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        origin_name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        content: { type: String, default: '' },

        thumb_url: { type: String, default: '' },
        poster_url: { type: String, default: '' },
        trailer_url: { type: String, default: '' },

        year: { type: Number },
        country: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Country',
        },
        type: {
            type: String,
            enum: ['single', 'series'],
            required: true,
        },
        status: {
            type: String,
            enum: ['draft', 'published'],
            default: 'published',
        },

        views: { type: Number, default: 0 },
        ratingCount: {
            type: Number,
            default: 0,
        },
        averageRating: {
            type: Number,
            default: 0,
        },

        isRecommended: {
            type: Boolean,
            default: false,
        },
        isOnBanner: {
            type: Boolean,
            default: false,
        },
        genres: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Genre',
            },
        ],

        episodes: [serverSchema], // Một bộ phim có thể có nhiều server
    },
    {
        timestamps: true, // Tự động thêm createdAt và updatedAt
    }
);

module.exports = mongoose.model('Movie', movieSchema);
