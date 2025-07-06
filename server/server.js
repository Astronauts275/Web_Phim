// Import các thư viện cần thiết
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db'); // Import hàm kết nối database

// --- Cấu hình cơ bản ---
// Đọc các biến môi trường từ file .env
dotenv.config();

// Kết nối tới cơ sở dữ liệu MongoDB
connectDB();

// Khởi tạo ứng dụng Express
const app = express();

// --- Middleware (Các phần xử lý trung gian) ---
// Cho phép các yêu cầu từ các domain khác (quan trọng cho Frontend)
app.use(cors());

// Cho phép server đọc được dữ liệu dạng JSON từ request body
app.use(express.json());
// --- Routes (Các tuyến đường API) ---
// Tạo một route cơ bản để kiểm tra server có hoạt động không
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Import và Sử dụng auth routes
const authRoutes = require('./routes/auth.route');
const movieRoutes = require('./routes/movie.route.js');
const genreRoutes = require('./routes/genre.route.js');
const publicRoutes = require('./routes/public.route.js');
const userRoutes = require('./routes/user.route.js');
const adminRoutes = require('./routes/admin.route.js');
const countryRoutes = require('./routes/country.route.js');
const profileRoutes = require('./routes/profile.route.js');
const commentRoutes = require('./routes/comment.route.js');

app.use('/api/auth', authRoutes);
app.use('/api/admin/movies', movieRoutes);
app.use('/api/admin/genres', genreRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/countries', countryRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/comments', commentRoutes);

// --- Khởi động Server ---
// Lấy cổng từ file .env, nếu không có thì mặc định là 5000
const PORT = process.env.PORT || 5000;

// Lắng nghe các kết nối trên cổng đã định nghĩa
app.listen(PORT, () => {
    console.log(`[PHIEN BAN MOI] ==> Server dang chay o cong: ${PORT}`);
});
