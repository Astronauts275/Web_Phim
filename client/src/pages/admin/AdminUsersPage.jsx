import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminUsers, deleteUserApi, createUserApi, updateUserApi } from '../../services/apiService';
import UserFormModal from '../../components/admin/UserFormModal';

const AdminUsersPage = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');

    const { accessToken } = useSelector((state) => state.auth);

    const fetchUsers = useCallback(
        async (search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                const response = await getAdminUsers(accessToken, search);
                setUsers(response.data.data);
            } catch (error) {
                console.error('Lỗi khi tải người dùng:', error);
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchUsers(submittedSearch);
    }, [fetchUsers, submittedSearch]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

    const handleOpenForm = (user = null) => {
        setEditingUser(user);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingUser(null);
    };

    const handleSave = async (formData) => {
        try {
            if (editingUser) {
                await updateUserApi(editingUser._id, formData, accessToken);
            } else {
                await createUserApi(formData, accessToken);
            }
            handleCloseForm();
            fetchUsers(submittedSearch);
        } catch (err) {
            console.error('Lỗi khi lưu người dùng:', err);
            alert(err.response?.data?.message || 'Không thể lưu người dùng.');
        }
    };

    const handleDelete = async (userId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này không?')) {
            try {
                await deleteUserApi(userId, accessToken);
                fetchUsers(submittedSearch);
            } catch (err) {
                console.error('Lỗi khi xóa người dùng:', err);
                alert('Đã xảy ra lỗi khi xóa người dùng!');
            }
        }
    };

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Người dùng ({users.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    + Thêm Người dùng
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo username hoặc email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Tìm
                </button>
            </form>

            <div className="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Username
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Vai trò
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hành động
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold text-gray-900">{user.username}</td>
                                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                            user.role === 'admin'
                                                ? 'bg-purple-100 text-purple-800'
                                                : 'bg-gray-100 text-gray-800'
                                        }`}
                                    >
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleOpenForm(user)}
                                        className="font-medium text-blue-600 hover:underline mr-4"
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user._id)}
                                        className="font-medium text-red-600 hover:underline"
                                    >
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isFormOpen && <UserFormModal userToEdit={editingUser} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminUsersPage;
