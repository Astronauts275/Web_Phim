const User = require('../models/user.model.js');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');

// HÀM ĐĂNG KÝ NGƯỜI DÙNG
const registerUser = async (req, res) => {
    // 0. Kiểm tra lỗi validation từ route
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        // 1. Lấy dữ liệu từ request body
        const { username, email, password } = req.body;

        // 2. Kiểm tra xem email hoặc username đã tồn tại trong DB chưa
        const userExists = await User.findOne({ $or: [{ email }, { username }] });

        if (userExists) {
            // Nếu đã tồn tại, trả về lỗi 409 Conflict
            return res.status(409).json({ message: 'Email hoặc username đã tồn tại.' });
        }

        // 3. Mã hóa mật khẩu (rất quan trọng)
        const salt = await bcrypt.genSalt(10); // Tạo một chuỗi ngẫu nhiên để mã hóa
        const hashedPassword = await bcrypt.hash(password, salt); // Mã hóa mật khẩu

        // 4. Tạo một người dùng mới trong bộ nhớ
        const newUser = new User({
            username,
            email,
            password: hashedPassword, // Lưu mật khẩu đã được mã hóa
        });

        // 5. Lưu người dùng mới vào database
        await newUser.save();

        // 6. Trả về response thành công (không bao giờ trả về password)
        res.status(201).json({
            message: 'Tạo tài khoản thành công!',
            data: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role,
            },
        });
    } catch (error) {
        // Xử lý các lỗi server khác
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// HÀM ĐĂNG NHẬP
const loginUser = async (req, res) => {
    // Kiểm tra lỗi validation từ route
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { email, password } = req.body;

        // 1. Tìm user trong database bằng email
        const user = await User.findOne({ email });
        if (!user) {
            // Nếu không tìm thấy user, trả về lỗi 401
            return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác.' });
        }

        // 2. So sánh mật khẩu người dùng nhập với mật khẩu trong DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // Nếu mật khẩu không khớp, trả về lỗi 401
            return res.status(401).json({ message: 'Email hoặc mật khẩu không chính xác.' });
        }

        // 3. Nếu thông tin chính xác, tạo payload cho JWT
        const payload = {
            id: user._id,
            role: user.role,
        };

        // 4. Tạo accessToken và refreshToken
        const accessToken = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '30m' });
        const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_KEY, { expiresIn: '7d' }); // Cần thêm JWT_REFRESH_KEY vào file .env

        // 5. Trả về thông tin user và 2 token
        res.status(200).json({
            message: 'Đăng nhập thành công!',
            data: {
                user: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                },
                accessToken,
                refreshToken,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// HÀM LẤY THÔNG TIN NGƯỜI DÙNG
const getMe = async (req, res) => {
    try {
        // req.user.id được tạo ra bởi middleware verifyToken
        const user = await User.findById(req.user.id).select('-password');
        res.json({ data: user });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

// HÀM CHO NGƯỜI DÙNG TỰ CẬP NHẬT THÔNG TIN CÁ NHÂN (VÍ DỤ: AVATAR)
const updateMyProfile = async (req, res) => {
    try {
        const { avatar } = req.body;
        // Chỉ cho phép cập nhật các trường được chỉ định, ví dụ 'avatar'
        const allowedUpdates = { avatar };

        const user = await User.findByIdAndUpdate(
            req.user.id, // Lấy id từ token đã được xác thực
            { $set: allowedUpdates },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'Không tìm thấy người dùng.' });
        }

        res.status(200).json({ message: 'Cập nhật thông tin thành công!', data: user });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// HÀM CHO NGƯỜI DÙNG TỰ ĐỔI MẬT KHẨU
const changeMyPassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        // 1. Kiểm tra dữ liệu đầu vào
        if (!oldPassword || !newPassword) {
            return res.status(400).json({ message: 'Vui lòng cung cấp mật khẩu cũ và mới.' });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
        }

        // 2. Tìm người dùng
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'Không tìm thấy người dùng.' });
        }

        // 3. So sánh mật khẩu cũ
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Mật khẩu cũ không chính xác.' });
        }

        // 4. Mã hóa và cập nhật mật khẩu mới
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.status(200).json({ message: 'Đổi mật khẩu thành công!' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// LẤY DANH SÁCH PHIM YÊU THÍCH
const getFavoriteMovies = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate({
            path: 'favoriteMovies',
            select: 'name slug thumb_url year', // Chỉ lấy các trường cần thiết
        });
        if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng.' });
        res.status(200).json({ data: user.favoriteMovies });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// THÊM PHIM VÀO DANH SÁCH YÊU THÍCH
const addFavoriteMovie = async (req, res) => {
    try {
        const movieId = req.params.movieId;
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $addToSet: { favoriteMovies: movieId } }, // $addToSet để không thêm trùng lặp
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng.' });
        res.status(200).json({ message: 'Đã thêm vào danh sách yêu thích.', data: user.favoriteMovies });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};

// XÓA PHIM KHỎI DANH SÁCH YÊU THÍCH
const removeFavoriteMovie = async (req, res) => {
    try {
        const movieId = req.params.movieId;
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $pull: { favoriteMovies: movieId } }, // $pull để xóa phần tử khỏi mảng
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'Không tìm thấy người dùng.' });
        res.status(200).json({ message: 'Đã xóa khỏi danh sách yêu thích.', data: user.favoriteMovies });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ', error: error.message });
    }
};
// Nhớ export cả hàm mới
module.exports = {
    registerUser,
    loginUser,
    getMe,
    updateMyProfile,
    changeMyPassword,
    getFavoriteMovies,
    addFavoriteMovie,
    removeFavoriteMovie,
};
