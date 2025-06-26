import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white p-4 text-center">
            <div className="container mx-auto">
                <p>&copy; {new Date().getFullYear()} PhimHay. Tất cả bản quyền được bảo lưu.</p>
                <p>Một sản phẩm của Team Hieprocode</p>
            </div>
        </footer>
    );
};

export default Footer;
