import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const AdminRoute = () => {
    // Lấy state từ Redux, bao gồm cả user và cờ isLoading
    const { isAuthenticated, user, isLoading } = useSelector((state) => state.auth);
    const location = useLocation();

    // TRẠNG THÁI 1: ĐANG TẢI DỮ LIỆU TỪ LOCALSTORAGE
    // Nếu Redux đang trong quá trình kiểm tra, hiển thị một thông báo chờ.
    // Điều này rất quan trọng khi F5 trang.
    if (isLoading) {
        return <div>Đang kiểm tra quyền truy cập...</div>;
    }

    // TRẠNG THÁI 2: ĐÃ TẢI XONG, KIỂM TRA QUYỀN
    // Điều kiện bây giờ là: ĐÃ ĐĂNG NHẬP VÀ `user` PHẢI TỒN TẠI VÀ `user.role` PHẢI LÀ 'admin'
    if (isAuthenticated && user?.role === 'admin') {
        // Nếu đủ điều kiện, cho phép đi tiếp bằng cách render <Outlet />
        return <Outlet />;
    }

    // TRẠNG THÁI 3: KHÔNG ĐỦ QUYỀN
    // Nếu không đủ điều kiện, chuyển hướng về trang login và "ghi chú" lại nơi họ định đến
    return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AdminRoute;
