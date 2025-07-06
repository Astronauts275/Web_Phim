// client/src/components/profile/UpdatePassword.jsx
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { changeMyPasswordApi } from '../../services/apiService';

const UpdatePassword = () => {
    const { accessToken } = useSelector((state) => state.auth);
    const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        if (passwords.newPassword !== passwords.confirmPassword) {
            return setError('Mật khẩu mới không khớp.');
        }
        try {
            const res = await changeMyPasswordApi(
                { oldPassword: passwords.oldPassword, newPassword: passwords.newPassword },
                accessToken
            );
            setMessage(res.data.message);
            setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi khi đổi mật khẩu.');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium leading-6 text-white">Đổi mật khẩu</h3>
                <p className="mt-1 text-sm text-gray-400">
                    Đảm bảo bạn sử dụng một mật khẩu dài và ngẫu nhiên để giữ an toàn.
                </p>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300">Mật khẩu cũ</label>
                    <input
                        type="password"
                        name="oldPassword"
                        value={passwords.oldPassword}
                        onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })}
                        className="mt-1 w-full p-2 rounded bg-gray-700 border border-gray-600"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Mật khẩu mới</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={passwords.newPassword}
                        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                        className="mt-1 w-full p-2 rounded bg-gray-700 border border-gray-600"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Xác nhận mật khẩu mới</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={passwords.confirmPassword}
                        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                        className="mt-1 w-full p-2 rounded bg-gray-700 border border-gray-600"
                        required
                    />
                </div>
                {message && <div className="text-sm text-green-400">{message}</div>}
                {error && <div className="text-sm text-red-400">{error}</div>}
                <div className="text-right">
                    <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition"
                    >
                        Cập nhật Mật khẩu
                    </button>
                </div>
            </form>
        </div>
    );
};
export default UpdatePassword;
