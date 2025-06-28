import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import { FaSearch, FaHistory, FaGlobe, FaUser } from 'react-icons/fa';

const Header = () => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // --- LOGIC MỚI CHO THANH TÌM KIẾM ---
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault(); // Ngăn form submit và tải lại trang
        if (searchQuery.trim()) {
            // Chuyển hướng đến trang tìm kiếm với query trên URL
            navigate(`/tim-kiem?q=${searchQuery}`);
            setSearchQuery(''); // Xóa nội dung trong ô tìm kiếm sau khi đã tìm
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="bg-gradient-to-r from-green-900 to-gray-900 text-white px-6 py-2 shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo & Menu */}
                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-3xl font-bold text-green-400">
                        PHIMHAY
                    </Link>
                    <Link to="/" className="hover:text-white text-sm">
                        Thư Quyến Nhất Mộng
                    </Link>
                    <Link to="/" className="font-semibold text-sm hover:text-white">
                        TOP PHIM
                    </Link>
                    <div className="relative group">
                        <button className="text-sm hover:text-white flex items-center">
                            Khác <span className="ml-1">▾</span>
                        </button>
                        {/* Dropdown giả lập */}
                        <div className="absolute hidden group-hover:block bg-white text-black mt-1 rounded shadow-md p-2">
                            <Link to="/" className="block px-2 py-1 hover:bg-gray-100 text-sm">
                                Thể loại
                            </Link>
                            <Link to="/" className="block px-2 py-1 hover:bg-gray-100 text-sm">
                                Quốc gia
                            </Link>
                        </div>
                    </div>
                </div>

                {/* --- SỬA LẠI KHỐI SEARCH ĐỂ DÙNG FORM --- */}
                <form onSubmit={handleSearchSubmit} className="flex items-center space-x-3 flex-1 mx-6 max-w-md">
                    <input
                        type="text"
                        placeholder="Tìm kiếm phim..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-1 bg-gray-700 text-white rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    <button type="submit" className="text-white text-xl hover:text-green-400">
                        <FaSearch />
                    </button>
                </form>
                {/* Actions */}
                <div className="flex items-center space-x-4 text-sm">
                    {isAuthenticated ? (
                        <div className="flex items-center space-x-2">
                            <FaUser />
                            <span>{user?.username}</span>
                            <button
                                onClick={handleLogout}
                                className="ml-2 bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
                            >
                                Đăng xuất
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-green-300">
                                Đăng nhập
                            </Link>
                            <Link to="/register" className="bg-green-500 px-3 py-1 rounded hover:bg-green-600 text-xs">
                                Đăng ký
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
