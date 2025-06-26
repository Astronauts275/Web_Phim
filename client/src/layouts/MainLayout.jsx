import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

// Component này nhận một prop là 'children', chính là nội dung của trang
const MainLayout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Header />

            {/* Phần nội dung chính của trang sẽ được hiển thị ở đây */}
            <main className="flex-grow">{children}</main>

            <Footer />
        </div>
    );
};

export default MainLayout;
