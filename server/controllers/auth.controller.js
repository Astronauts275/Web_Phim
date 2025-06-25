const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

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
            return res.status(409).json({ message: "Email hoặc username đã tồn tại." });
        }

        // 3. Mã hóa mật khẩu (rất quan trọng)
        const salt = await bcrypt.genSalt(10); // Tạo một chuỗi ngẫu nhiên để mã hóa
        const hashedPassword = await bcrypt.hash(password, salt); // Mã hóa mật khẩu

        // 4. Tạo một người dùng mới trong bộ nhớ
        const newUser = new User({
            username,
            email,
            password: hashedPassword // Lưu mật khẩu đã được mã hóa
        });
        
        // 5. Lưu người dùng mới vào database
        await newUser.save();

        // 6. Trả về response thành công (không bao giờ trả về password)
        res.status(201).json({
            message: "Tạo tài khoản thành công!",
            data: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        // Xử lý các lỗi server khác
        res.status(500).json({ message: "Lỗi máy chủ", error: error.message });
    }
};

module.exports = { registerUser };