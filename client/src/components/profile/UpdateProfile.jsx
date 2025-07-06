// client/src/components/profile/UpdateProfile.jsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateMyProfileApi } from '../../services/apiService';
import { updateUserProfile } from '../../redux/slices/authSlice';

const UpdateProfile = () => {
    const dispatch = useDispatch();
    const { user, accessToken } = useSelector((state) => state.auth);
    const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleAvatarSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            const res = await updateMyProfileApi({ avatar: avatarUrl }, accessToken);
            dispatch(updateUserProfile(res.data.data));
            setMessage('Cập nhật thành công!');
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi cập nhật.');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium leading-6 text-white">Thông tin cá nhân</h3>
                <p className="mt-1 text-sm text-gray-400">Thông tin này sẽ được hiển thị công khai.</p>
            </div>
            <form onSubmit={handleAvatarSubmit} className="space-y-4">
                <div className="flex items-center gap-4">
                    <img
                        src={
                            user?.avatar ||
                            `https://ui-avatars.com/api/?name=${user?.username}&background=1c1b22&color=fff&size=96`
                        }
                        alt="Avatar"
                        className="w-24 h-24 rounded-full object-cover"
                    />
                    <div>
                        <p className="font-bold text-xl">{user?.username}</p>
                        <p className="text-gray-400">{user?.email}</p>
                    </div>
                </div>
                <div>
                    <label htmlFor="avatarUrl" className="block text-sm font-medium text-gray-300">
                        URL ảnh đại diện
                    </label>
                    <input
                        type="url"
                        id="avatarUrl"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        placeholder="https://example.com/image.png"
                        className="mt-1 w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
                {message && <div className="text-sm text-green-400">{message}</div>}
                {error && <div className="text-sm text-red-400">{error}</div>}
                <div className="text-right">
                    <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition"
                    >
                        Lưu thay đổi
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateProfile;
