import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminGenres, deleteGenreApi, createGenreApi, updateGenreApi } from '../../services/apiService';
import GenreFormModal from '../../components/admin/GenreFormModal';

const AdminGenresPage = () => {
    const [genres, setGenres] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingGenre, setEditingGenre] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');

    const { accessToken } = useSelector((state) => state.auth);

    // Dùng useCallback để ổn định hàm fetchGenres
    const fetchGenres = useCallback(
        async (search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                setError(null); // Reset lỗi mỗi khi fetch
                const response = await getAdminGenres(accessToken, search);
                setGenres(response.data.data);
            } catch (error) {
                console.error('Lỗi khi tải thể loại:', error);
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    // SỬA LỖI: Chỉ giữ lại MỘT useEffect này
    useEffect(() => {
        fetchGenres(submittedSearch);
    }, [fetchGenres, submittedSearch]); // Lắng nghe cả fetchGenres và submittedSearch

    // Hàm xử lý khi nhấn nút tìm kiếm
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

    // --- Các hàm handleOpenForm, handleCloseForm, handleSave, handleDelete giữ nguyên ---
    const handleOpenForm = (genre = null) => {
        setEditingGenre(genre);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingGenre(null);
    };

    const handleSave = async (formData) => {
        try {
            if (editingGenre) {
                await updateGenreApi(editingGenre._id, formData, accessToken);
            } else {
                await createGenreApi(formData, accessToken);
            }
            handleCloseForm();
            fetchGenres(submittedSearch);
        } catch (err) {
            console.error('Lỗi khi lưu thể loại:', err);
            alert(err.response?.data?.message || 'Không thể lưu thể loại.');
        }
    };

    const handleDelete = async (genreId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa thể loại này không?')) {
            try {
                await deleteGenreApi(genreId, accessToken);
                fetchGenres(submittedSearch);
            } catch (err) {
                console.error('Lỗi khi xóa thể loại:', err);
                alert('Đã xảy ra lỗi khi xóa thể loại!');
            }
        }
    };

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Thể loại ({genres.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    + Thêm Thể loại mới
                </button>
            </div>

            {/* --- FORM TÌM KIẾM --- */}
            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo tên thể loại..."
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
                                Tên Thể loại
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Slug
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hành động
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {genres.map((genre) => (
                            <tr key={genre._id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold text-gray-900">{genre.name}</td>
                                <td className="px-6 py-4 text-gray-600">{genre.slug}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleOpenForm(genre)}
                                        className="font-medium text-blue-600 hover:underline mr-4"
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(genre._id)}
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

            {isFormOpen && <GenreFormModal genreToEdit={editingGenre} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminGenresPage;
