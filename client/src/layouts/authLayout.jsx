import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AuthLayout = () => {
    return (
        // Nền đen toàn màn hình, giống trang Login/Register
        <div className="relative h-screen w-full bg-black">
            {/* Lớp phủ mờ */}
            <div className="bg-black w-full h-full bg-opacity-50">
                {/* Header đơn giản chỉ chứa Logo */}
                <nav className="px-12 py-5">
                    <Link to="/">
                        <h1 className=" text-green-400 text-5xl font-bold tracking-wider">PHIMHAY</h1>
                    </Link>
                </nav>

                {/* "Khung tranh" để hiển thị LoginPage hoặc RegisterPage */}
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
