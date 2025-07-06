// client/src/pages/ProfilePage.jsx

import React, { useState } from 'react';
import { FaUser, FaShieldAlt, FaHeart } from 'react-icons/fa';
import UpdateProfile from '../components/profile/UpdateProfile';
import UpdatePassword from '../components/profile/UpdatePassword';
import FavoriteList from '../components/profile/FavoriteList';

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const renderContent = () => {
        switch (activeTab) {
            case 'profile':
                return <UpdateProfile />;
            case 'security':
                return <UpdatePassword />;
            case 'favorites':
                return <FavoriteList />;
            default:
                return <UpdateProfile />;
        }
    };

    const NavLink = ({ tabName, icon, label }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeTab === tabName
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
            }`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );

    return (
        <div className="container mx-auto px-4 py-10 text-white min-h-screen">
            <h1 className="text-4xl font-bold mb-8">Cài đặt Tài khoản</h1>
            <div className="lg:flex gap-10">
                {/* --- Sidebar Menu --- */}
                <aside className="lg:w-1/4 mb-8 lg:mb-0">
                    <nav className="space-y-2">
                        <NavLink tabName="profile" label="Thông tin cá nhân" icon={<FaUser />} />
                        <NavLink tabName="security" label="Đổi mật khẩu" icon={<FaShieldAlt />} />
                        <NavLink tabName="favorites" label="Phim đã lưu" icon={<FaHeart />} />
                    </nav>
                </aside>

                {/* --- Content Area --- */}
                <main className="lg:w-3/4">
                    <div className="bg-[#1a1a1a] p-8 rounded-lg shadow-2xl">{renderContent()}</div>
                </main>
            </div>
        </div>
    );
};

export default ProfilePage;
