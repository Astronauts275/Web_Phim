const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            // Ví dụ: "han-quoc"
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Country', countrySchema);
