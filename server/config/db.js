const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Dùng biến môi trường đã khai báo trong file .env
        const conn = await mongoose.connect(process.env.MONGO_URI);

        // Log ra terminal để biết đã kết nối thành công
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // Log ra lỗi nếu kết nối thất bại
        console.error(`Error: ${error.message}`);
        // Thoát khỏi tiến trình với mã lỗi 1 (lỗi nghiêm trọng)
        process.exit(1);
    }
};

module.exports = connectDB;