import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { FaTachometerAlt, FaFilm, FaThList, FaUsers, FaGlobe, FaComment, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

// Component con cho mỗi mục trong Sidebar
const SidebarNavLink = ({ to, icon, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                isActive ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`
        }
    >
        {icon}
        <span className="ml-3">{children}</span>
    </NavLink>
);

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        // Không cần navigate ở đây vì ProtectedRoute sẽ tự xử lý
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            <div className="px-4 py-6 text-center border-b border-gray-700">
                <Link to="/" className="text-2xl font-extrabold text-green-400">
                    PHIMHAY
                </Link>
                <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2">
                <SidebarNavLink to="/admin" end icon={<FaTachometerAlt />}>
                    Dashboard
                </SidebarNavLink>
                <SidebarNavLink to="/admin/movies" icon={<FaFilm />}>
                    Quản lý Phim
                </SidebarNavLink>
                <SidebarNavLink to="/admin/genres" icon={<FaThList />}>
                    Quản lý Thể loại
                </SidebarNavLink>
                <SidebarNavLink to="/admin/countries" icon={<FaGlobe />}>
                    Quản lý Quốc gia
                </SidebarNavLink>
                <SidebarNavLink to="/admin/users" icon={<FaUsers />}>
                    Quản lý User
                </SidebarNavLink>
                <SidebarNavLink to="/admin/comments" icon={<FaComment />}>
                    Quản lý Bình luận
                </SidebarNavLink>
            </nav>
            <div className="px-4 py-4 border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-red-400 hover:bg-gray-700 hover:text-red-300"
                >
                    <FaSignOutAlt />
                    <span className="ml-3">Đăng xuất</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-gray-200">
            {/* --- SIDEBAR --- */}
            {/* Mobile (Trượt ra) */}
            <div
                className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-800 text-white transition duration-300 transform lg:hidden ${
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <SidebarContent />
            </div>
            {/* Desktop (Luôn hiển thị) */}
            <div className="hidden lg:flex lg:flex-shrink-0">
                <div className="flex flex-col w-64">
                    <SidebarContent />
                </div>
            </div>

            {/* --- MAIN CONTENT --- */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header của Admin */}
                <header className="flex justify-between items-center bg-white shadow-md p-4 lg:justify-end">
                    <button onClick={() => setIsSidebarOpen(true)} className="text-gray-500 lg:hidden">
                        <FaBars className="h-6 w-6" />
                    </button>
                    <div className="flex items-center">
                        <span className="text-sm font-medium mr-2">{user?.username}</span>
                        <img
                            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.username}`}
                            alt="avatar"
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    </div>
                </header>

                {/* Nội dung chính của các trang */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    <div className="container mx-auto px-6 py-8">
                        <Outlet />
                    </div>
                </main>
            </div>

            {/* Lớp phủ cho mobile khi sidebar mở */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black opacity-50 z-20 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
};

export default AdminLayout;
