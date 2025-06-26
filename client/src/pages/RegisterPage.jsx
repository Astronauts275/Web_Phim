import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../redux/slices/authSlice';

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

    // Lấy isLoading và error từ Redux store
    const { isLoading, error: apiError } = useSelector((state) => state.auth);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setClientError('');
        setRegisterSuccess(false);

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
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="p-8 bg-white rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-4 text-center">Tạo tài khoản</h2>

                {/* --- PHẦN HIỂN THỊ LỖI VÀ THÀNH CÔNG --- */}
                {registerSuccess && (
                    <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
                        Đăng ký thành công! Sẽ chuyển đến trang đăng nhập...
                    </div>
                )}
                {clientError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{clientError}</div>}
                {/* Dòng này sẽ lấy lỗi từ API và hiển thị ra */}
                {apiError && (
                    <div
                        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
                        role="alert"
                    >
                        {/* Dòng này để hiển thị lỗi có dạng { "message": "..." } */}
                        {apiError.message && <p className="font-bold">{apiError.message}</p>}

                        {/* Phần này để hiển thị lỗi có dạng { "errors": [ ... ] } */}
                        {apiError.errors && (
                            <ul className="list-disc list-inside">
                                {apiError.errors.map((err, index) => (
                                    <li key={index}>{err.msg}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                {/* ... các input field của form ... */}
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2 text-sm font-bold">Mật khẩu</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block mb-2 text-sm font-bold">Nhập lại Mật khẩu</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border rounded"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full py-2 px-4 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-green-300"
                    disabled={isLoading}
                >
                    {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
                </button>
            </form>
        </div>
    );
};

export default RegisterPage;
