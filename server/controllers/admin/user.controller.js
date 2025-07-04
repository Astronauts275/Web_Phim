const User = require('../../models/user.model.js');
const bcrypt = require('bcryptjs');

// Lấy danh sách tất cả người dùng (có tìm kiếm)
exports.getAllUsers = async (req, res) => {
    try {
        const searchQuery = req.query.q || '';
        let filter = {};
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'i');
            filter = { $or: [{ username: regex }, { email: regex }] };
        }
        const users = await User.find(filter).select('-password'); // Bỏ trường password ra khỏi kết quả
        res.json({ message: 'Lấy danh sách người dùng thành công', data: users });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

// Tạo người dùng mới (Bởi Admin)
exports.createUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword, role });
        await newUser.save();
        res.status(201).json({ message: 'Tạo người dùng thành công', data: newUser });
    } catch (error) {
        res.status(400).json({ message: 'Lỗi khi tạo người dùng', error: error.message });
    }
};

// Cập nhật thông tin người dùng (Bởi Admin)
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        // Lấy tất cả dữ liệu có thể có từ body
        const { username, email, role, password } = req.body;

        // Tạo một object để chứa các trường sẽ được cập nhật
        const updateFields = {
            username,
            email,
            role,
        };

        // QUAN TRỌNG: Chỉ mã hóa và cập nhật mật khẩu NẾU có mật khẩu mới được gửi lên
        if (password && password.length > 0) {
            // Chúng ta cũng nên thêm validation cho độ dài password ở đây nếu cần
            if (password.length < 6) {
                return res.status(400).json({ message: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
            }
            const salt = await bcrypt.genSalt(10);
            updateFields.password = await bcrypt.hash(password, salt);
        }

        // Thực hiện cập nhật với các trường đã được chuẩn bị
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: updateFields }, // Dùng $set để chỉ cập nhật các trường có trong object
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'Không tìm thấy người dùng' });
        }

        res.json({ message: 'Cập nhật người dùng thành công', data: updatedUser });
    } catch (error) {
        res.status(400).json({ message: 'Lỗi khi cập nhật người dùng', error: error.message });
    }
};
// Xóa người dùng
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
        res.json({ message: 'Xóa người dùng thành công' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};
