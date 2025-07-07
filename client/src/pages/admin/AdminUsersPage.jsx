import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminUsers, deleteUserApi, createUserApi, updateUserApi } from '../../services/apiService';
// Bạn sẽ cần tạo UserFormModal tương tự như GenreFormModal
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
                setError('Đã xảy ra lỗi khi tải dữ liệu người dùng.');
                console.error('Error fetching users:', error);
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchUsers(submittedSearch);
    }, [fetchUsers, submittedSearch]);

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
            alert(err.response?.data?.message || 'Không thể lưu người dùng.');
        }
    };

    const handleDelete = async (userId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này không?')) {
            try {
                await deleteUserApi(userId, accessToken);
                fetchUsers(submittedSearch);
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa người dùng!');
                console.error('Error deleting user:', err);
            }
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý User ({users.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-full sm:w-auto"
                >
                    + Thêm User mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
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

            <div className="space-y-3">
                <div className="hidden md:grid grid-cols-4 gap-4 px-4 py-2 font-bold text-gray-600 bg-gray-50 rounded-lg">
                    <span>User</span>
                    <span>Email</span>
                    <span>Role</span>
                    <span className="text-right">Hành động</span>
                </div>

                {users.length > 0 ? (
                    users.map((user) => (
                        <div
                            key={user._id}
                            className="bg-white rounded-lg shadow-md p-4 grid grid-cols-2 md:grid-cols-4 gap-4 items-center"
                        >
                            <div className="col-span-2 md:col-span-1 flex items-center gap-3">
                                <img
                                    src={user.avatar || `https://ui-avatars.com/api/?name=${user.username}`}
                                    alt="avatar"
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <span className="font-semibold text-gray-900">{user.username}</span>
                            </div>
                            <div className="md:hidden col-span-2 text-sm">
                                <span className="font-semibold">Email:</span> {user.email}
                            </div>
                            <div className="md:hidden col-span-2 text-sm">
                                <span className="font-semibold">Role:</span>{' '}
                                <span
                                    className={`font-bold ${user.role === 'admin' ? 'text-red-500' : 'text-gray-600'}`}
                                >
                                    {user.role}
                                </span>
                            </div>

                            <span className="hidden md:block text-gray-600">{user.email}</span>
                            <span className="hidden md:block font-bold text-gray-700 uppercase">{user.role}</span>

                            <div className="col-span-2 md:col-span-1 flex justify-end gap-4">
                                <button
                                    onClick={() => handleOpenForm(user)}
                                    className="font-medium text-blue-600 hover:underline"
                                >
                                    Sửa
                                </button>
                                <button
                                    onClick={() => handleDelete(user._id)}
                                    className="font-medium text-red-600 hover:underline"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500">Không tìm thấy người dùng nào.</p>
                )}
            </div>

            {isFormOpen && <UserFormModal userToEdit={editingUser} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminUsersPage;
