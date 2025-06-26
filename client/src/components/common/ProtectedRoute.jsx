import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

// Component này sẽ bao bọc các route cần bảo vệ
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!isAuthenticated) {
        // Nếu chưa đăng nhập, chuyển hướng về trang login
        // state={{ from: location }} để sau khi login có thể quay lại trang cũ
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Nếu đã đăng nhập, hiển thị component con (trang được bảo vệ)
    return children;
};

export default ProtectedRoute;
