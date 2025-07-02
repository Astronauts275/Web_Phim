import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom';

const HomeLayout = () => {
    return (
        // Div này không có padding top
        <div className="bg-[#0f0f0f]">
            <Header />
            {/* Outlet render nội dung ngay bên dưới Header */}
            <Outlet />
            <Footer />
        </div>
    );
};

export default HomeLayout;
