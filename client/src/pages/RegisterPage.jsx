import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../redux/slices/authSlice';
import bgMovie from '../assets/bg-movie.jpg';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [clientError, setClientError] = useState('');
    const [registerSuccess, setRegisterSuccess] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading, error: apiError } = useSelector((state) => state.auth);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setClientError('');
        setRegisterSuccess(false);

        if (formData.password.length > 6) {
            setClientError('Mật khẩu không được vượt quá 6 ký tự!');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setClientError('Mật khẩu nhập lại không khớp!');
            return;
        }

        const userData = {
            username: formData.username,
            email: formData.email,
            password: formData.password,
        };

        const resultAction = await dispatch(registerUser(userData));

        if (registerUser.fulfilled.match(resultAction)) {
            setRegisterSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } else {
            setClientError('Đăng ký thất bại. Vui lòng thử lại.');
        }
    };

    return (
        <div className="relative h-screen w-full">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgMovie})` }}
            ></div>
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>

            <div className="absolute top-4 left-6 z-10">
                <Link to="/">
                    <h1 className="text-[#00DC5A] text-4xl font-extrabold cursor-pointer">PHIMHAY</h1>
                </Link>
            </div>

            <div className="relative z-10 flex justify-center items-center h-full">
                <div className="bg-black bg-opacity-75 px-8 py-10 rounded-md w-[360px]">
                    <h2 className="text-white text-3xl font-bold mb-6">Đăng ký</h2>

                    {registerSuccess && (
                        <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-sm">
                            Đăng ký thành công! Sẽ chuyển đến trang đăng nhập...
                        </div>
                    )}
                    {clientError && (
                        <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
                            {clientError}
                        </div>
                    )}
                    {apiError && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">
                            {apiError.message && <p className="font-bold">{apiError.message}</p>}
                            {apiError.errors && (
                                <ul className="list-disc list-inside">
                                    {apiError.errors.map((err, index) => (
                                        <li key={index}>{err.msg}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            type="text"
                            name="username"
                            placeholder="Tên người dùng"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Mật khẩu (tối đa 6 ký tự)"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Nhập lại mật khẩu"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="w-full p-3 bg-neutral-700 text-white rounded placeholder-gray-400 focus:outline-none"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-[#00DC5A] hover:bg-green-500 transition text-white py-2 rounded font-semibold disabled:bg-green-300"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
                        </button>
                    </form>

                    <p className="text-neutral-400 text-sm mt-6">
                        Đã có tài khoản?{' '}
                        <Link to="/login" className="text-white hover:underline">
                            Đăng nhập ngay.
                        </Link>
                    </p>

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

export default RegisterPage;
