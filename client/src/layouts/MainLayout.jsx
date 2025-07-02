import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            {/* Áp dụng màu nền ở đây cho tất cả các trang con */}
            <main className="flex-grow bg-[#0f0f0f] text-white pt-24">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
