import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import { FaSearch, FaUser } from 'react-icons/fa';

const Header = () => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/tim-kiem?q=${searchQuery}`);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
<header className="fixed top-0 left-0 w-full z-50 px-6 py-3 bg-gradient-to-b from-black/80 via-black/30 to-transparent backdrop-blur-md text-white">
  <div className="max-w-7xl mx-auto flex items-center justify-between">
    <div className="flex items-center space-x-6">
      <Link to="/" className="text-2xl font-extrabold text-green-400 tracking-wide">PHIMHAY</Link>
      <Link to="/phim-bo" className="hover:text-green-300 text-sm">Phim Bộ</Link>
      <Link to="/phim-le" className="hover:text-green-300 text-sm">Phim Lẻ</Link>
      <Link to="/phim-chieu-rap" className="hover:text-green-300 text-sm">Phim Chiếu Rạp</Link>
      <div className="relative group">
        <button className="text-sm hover:text-green-300 flex items-center">
          Thể Loại <span className="ml-1">▾</span>
        </button>
        <div className="absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 bg-white text-black mt-1 rounded shadow-md p-2 z-50">
          <Link to="/the-loai/hanh-dong" className="block px-2 py-1 hover:bg-gray-100 text-sm">Hành Động</Link>
          <Link to="/the-loai/lang-man" className="block px-2 py-1 hover:bg-gray-100 text-sm">Lãng Mạn</Link>
          <Link to="/the-loai/hoat-hinh" className="block px-2 py-1 hover:bg-gray-100 text-sm">Hoạt Hình</Link>
          <Link to="/the-loai/kinh-di" className="block px-2 py-1 hover:bg-gray-100 text-sm">Kinh Dị</Link>
        </div>
      </div>
    </div>

    {/* Ô tìm kiếm */}
    <form onSubmit={handleSearchSubmit} className="flex items-center space-x-2 flex-1 mx-6 max-w-md">
      <input
        type="text"
        placeholder="Tìm kiếm phim..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-1 bg-white/10 text-white rounded-full text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button type="submit" className="text-white text-xl hover:text-green-400">
        <FaSearch />
      </button>
    </form>

    {/* Tài khoản */}
    <div className="flex items-center space-x-4 text-sm">
      {isAuthenticated ? (
        <div className="flex items-center space-x-2">
          <FaUser />
          <span>{user?.username}</span>
          <button onClick={handleLogout} className="ml-2 bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs">Đăng xuất</button>
        </div>
      ) : (
        <>
          <Link to="/login" className="hover:text-green-300">Đăng nhập</Link>
          <Link to="/register" className="bg-green-500 px-3 py-1 rounded hover:bg-green-600 text-xs">Đăng ký</Link>
        </>
      )}
    </div>
  </div>
</header>

    );
};

export default Header;
