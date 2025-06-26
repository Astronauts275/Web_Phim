import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice'; // Import action logout

const Header = () => {
    // Lấy state từ Redux store
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout()); // Gọi action để xóa token và user info
        navigate('/login'); // Chuyển về trang đăng nhập
    };

    return (
        <header className="bg-gray-900 text-white shadow-md">
            <div className="container mx-auto p-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-blue-400">
                    PHIMHAY
                </Link>
                <nav>
                    {isAuthenticated ? (
                        // GIAO DIỆN KHI ĐÃ ĐĂNG NHẬP
                        <div className="flex items-center space-x-4">
                            <span>Chào, {user?.username}!</span>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md text-sm font-medium"
                            >
                                Đăng xuất
                            </button>
                        </div>
                    ) : (
                        // GIAO DIỆN KHI CHƯA ĐĂNG NHẬP
                        <div className="space-x-4">
                            <Link to="/login" className="hover:text-blue-400">
                                Đăng nhập
                            </Link>
                            <Link
                                to="/register"
                                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md text-sm font-medium"
                            >
                                Đăng ký
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
