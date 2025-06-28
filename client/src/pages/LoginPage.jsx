// LoginPage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { loginUser } from '../redux/slices/authSlice';
import bgMovie from '../assets/bg-movie.jpg';



const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const { isLoading, error } = useSelector((state) => state.auth);
    const from = location.state?.from?.pathname || '/';

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const resultAction = await dispatch(loginUser(formData)).unwrap();
            const targetPath = resultAction.user?.role === 'admin' && from === '/' ? '/admin' : from;
            navigate(targetPath, { replace: true });
        } catch (rejectedValue) {
            console.error('Đăng nhập thất bại:', rejectedValue);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="relative h-screen w-full">
            {/* Nền ảnh + lớp phủ đen mờ */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgMovie})` }}
            ></div>
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

            {/* Logo */}
           <div className="absolute top-4 left-6 z-10">
                           <Link to="/" className="text-[#00DC5A] text-4xl font-extrabold cursor-pointer">
                               <h1 className="text-[#00DC5A] text-4xl font-extrabold cursor-pointer">PHIMHAY</h1>
                           </Link>
                       </div>

            {/* Form */}
            <div className="relative z-10 flex justify-center items-center h-full">
                <div className="bg-black bg-opacity-75 px-8 py-10 rounded-md w-[360px]">
                    <h2 className="text-white text-3xl font-bold mb-6">Đăng nhập</h2>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {error && (
                            <p className="p-3 bg-red-500 text-white rounded-md text-sm">
                                {error.message}
                            </p>
                        )}

                        <input
                            type="email"
                            name="email"
                            placeholder="Email hoặc số điện thoại"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Mật khẩu"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-[rgb(0,220,90)] hover:bg-green-500 transition text-white py-2 rounded font-semibold disabled:bg-green-300"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
                        </button>
                    </form>

                    {/* Ghi nhớ & trợ giúp */}
                    <div className="flex justify-between items-center text-sm text-neutral-400 mt-4">
                        <label className="flex items-center space-x-1">
                            <input type="checkbox" className="accent-[rgb(0,220,90)]" />
                            <span>Ghi nhớ tôi</span>
                        </label>
                        <a href="#" className="hover:underline">Cần trợ giúp?</a>
                    </div>

                    {/* Đăng ký */}
                    <p className="text-neutral-400 text-sm mt-6">
                        Mới tham gia PhimHay?{' '}
                        <Link to="/register" className="text-white hover:underline">
                            Đăng ký ngay.
                        </Link>
                    </p>

                    {/* reCAPTCHA */}
                    <p className="text-xs text-neutral-500 mt-4">
                        Trang này được bảo vệ bởi Google reCAPTCHA để đảm bảo bạn không phải là robot.
                    </p>
                </div>
            </div>
            {/* Nút quay lại trang chủ */}
        <div className="absolute bottom-4 left-6 z-10">
            <Link
                to="/"
                className="text-white text-sm bg-[rgb(0,220,90)] hover:bg-green-500 transition px-4 py-2 rounded shadow-md"
            >
                ← Quay lại trang chủ
            </Link>
        </div>
        </div>
    );
};

export default LoginPage;
