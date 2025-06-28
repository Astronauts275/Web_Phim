import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import { Outlet } from 'react-router-dom'; // <<< QUAN TRỌNG: Import Outlet

// Bỏ prop {children} đi, chúng ta không dùng nó nữa
const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            {/* Thay thế {children} bằng <Outlet /> */}
            <main className="flex-grow container mx-auto p-4">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;
