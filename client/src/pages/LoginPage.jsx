import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { loginUser } from '../redux/slices/authSlice';

const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // Lấy trạng thái từ Redux để biết khi nào đang loading và lỗi là gì
    const { isLoading, error } = useSelector((state) => state.auth);

    // Đọc đường dẫn người dùng định đến trước đó
    const from = location.state?.from?.pathname || '/';

    // --- HÀM HANDLESUBMIT ĐÃ ĐƯỢC NÂNG CẤP ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Dùng unwrap() để lấy kết quả hoặc lỗi trực tiếp từ action
            const resultAction = await dispatch(loginUser(formData)).unwrap();

            // Nếu dispatch thành công (không có lỗi), thực hiện chuyển hướng
            console.log('Đăng nhập thành công, user:', resultAction.user);

            // Logic chuyển hướng thông minh
            const targetPath = resultAction.user?.role === 'admin' && from === '/' ? '/admin' : from;
            console.log('Chuyển hướng đến:', targetPath);
            navigate(targetPath, { replace: true });
        } catch (rejectedValue) {
            // unwrap() sẽ tự động throw lỗi ở đây nếu action bị rejected
            console.error('Đăng nhập thất bại:', rejectedValue);
            // Lỗi đã được tự động lưu vào Redux state, component sẽ tự render lại để hiển thị
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // --- PHẦN JSX GIỮ NGUYÊN ---
    return (
        <div className="relative h-screen w-full bg-black">
            <div className="bg-black w-full h-full bg-opacity-50">
                <nav className="px-12 py-5">
                    <h1 className="text-red-600 text-5xl font-bold tracking-wider">PHIMHAY</h1>
                </nav>
                <div className="flex justify-center">
                    <div className="bg-black bg-opacity-70 px-16 py-16 self-center mt-2 lg:w-2/5 lg:max-w-md rounded-md w-full">
                        <h2 className="text-white text-4xl mb-8 font-semibold">Đăng nhập</h2>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
                            {error && <p className="p-3 bg-red-500 rounded-md">{error.message}</p>}

                            <input
                                type="email"
                                name="email"
                                placeholder="Email hoặc số điện thoại"
                                value={formData.email}
                                onChange={handleChange}
                                className="block rounded-md px-6 pt-6 pb-1 w-full text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0"
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                                className="block rounded-md px-6 pt-6 pb-1 w-full text-white bg-neutral-700 appearance-none focus:outline-none focus:ring-0"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-red-600 py-3 text-white rounded-md w-full mt-6 hover:bg-red-700 transition font-semibold disabled:bg-red-400"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
                            </button>
                        </form>

                        <p className="text-neutral-500 mt-12">
                            Bạn mới tham gia PhimHay?&nbsp;
                            <Link to="/register" className="text-white hover:underline">
                                Đăng ký ngay.
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
