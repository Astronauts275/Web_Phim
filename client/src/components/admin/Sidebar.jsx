import React from 'react';
import { NavLink } from 'react-router-dom';

// Định nghĩa một component Icon đơn giản
const Icon = ({ path }) => (
    <svg
        className="w-6 h-6 mr-3"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={path}></path>
    </svg>
);

const Sidebar = () => {
    // Class CSS sẽ được áp dụng cho link đang active
    const activeClass = 'flex items-center px-4 py-2 rounded-lg bg-gray-700 text-white';
    const inactiveClass = 'flex items-center px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white';

    return (
        <aside className="w-64 bg-gray-800 text-gray-200 flex flex-col h-screen">
            <div className="bg-gray-900 p-4 text-center text-xl font-bold border-b border-gray-700">Admin Panel</div>
            <nav className="flex-grow p-4">
                <ul>
                    <li>
                        <NavLink to="/admin" end className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>
                            <Icon path="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            <span>Dashboard</span>
                        </NavLink>
                    </li>
                    <li className="mt-2">
                        <NavLink
                            to="/admin/movies"
                            className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                        >
                            <Icon path="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4" />
                            <span>Quản lý Phim</span>
                        </NavLink>
                    </li>
                    <li className="mt-2">
                        <NavLink
                            to="/admin/genres"
                            className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                        >
                            <Icon path="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2m14 0h-2" />
                            <span>Quản lý Thể loại</span>
                        </NavLink>
                    </li>
                    <li className="mt-2">
                        <NavLink
                            to="/admin/users"
                            className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                        >
                            <Icon path="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 006-6v-1a6 6 0 00-9-5.197" />
                            <span>Quản lý User</span>
                        </NavLink>
                    </li>
                    <li className="mt-2">
                        <NavLink
                            to="/admin/countries"
                            className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                        >
                            {/* Icon hình quả địa cầu cho Quốc gia */}
                            <Icon path="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <span>Quản lý Quốc gia</span>
                        </NavLink>
                    </li>
                    <li className="mt-2">
                        <NavLink
                            to="/admin/comments"
                            className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
                        >
                            {/* Icon tin nhắn/bình luận */}
                            <Icon path="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                            <span>Quản lý Bình luận</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
