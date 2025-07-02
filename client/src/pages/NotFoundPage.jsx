import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
            <h1 className="text-9xl font-extrabold text-green-400 tracking-widest">404</h1>
            <div className="bg-red-600 px-2 text-sm rounded rotate-12 absolute">Trang không tồn tại</div>
            <p className="text-gray-400 mt-4 mb-8 text-lg">
                Oops! Có vẻ như bạn đã đi lạc vào một chiều không gian khác.
            </p>
            <Link
                to="/"
                className="px-8 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300"
            >
                Quay về Trang chủ
            </Link>
        </div>
    );
};

export default NotFoundPage;
