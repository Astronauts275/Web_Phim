const jwt = require('jsonwebtoken');

// Middleware 1: Kiểm tra xem người dùng đã đăng nhập hay chưa
const verifyToken = (req, res, next) => {
    // Lấy token từ header của request
    const authHeader = req.header('Authorization');
    // 'Bearer <token>' -> token sẽ ở vị trí 1 sau khi split
    const token = authHeader && authHeader.split(' ')[1]; 

    // Nếu không có token, trả về lỗi 401 (Unauthorized)
    if (!token) {
        return res.status(401).json({ message: 'Không tìm thấy token truy cập.' });
    }

    try {
        // Xác thực token bằng khóa bí mật
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        // Nếu token hợp lệ, lưu thông tin user đã giải mã vào request
        // để các hàm xử lý sau có thể sử dụng
        req.user = decoded;
        next(); // Cho phép request đi tiếp đến hàm xử lý tiếp theo
    } catch (error) {
        // Nếu token không hợp lệ hoặc hết hạn, trả về lỗi 403 (Forbidden)
        console.error(error);
        return res.status(403).json({ message: 'Token không hợp lệ.' });
    }
};

// Middleware 2: Kiểm tra xem người dùng có phải là Admin không
const verifyAdmin = (req, res, next) => {
    // Middleware này phải được dùng SAU `verifyToken`
    // vì nó cần `req.user` do `verifyToken` tạo ra.
    if (req.user && req.user.role === 'admin') {
        next(); // Nếu là admin, cho phép đi tiếp
    } else {
        // Nếu không phải admin, trả về lỗi 403
        return res.status(403).json({ message: 'Yêu cầu quyền Admin!' });
    }
};

module.exports = { verifyToken, verifyAdmin };