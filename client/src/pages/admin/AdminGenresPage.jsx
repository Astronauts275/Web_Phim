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

    // Toàn bộ logic (các hàm fetch, handle...) giữ nguyên, không cần thay đổi
    const fetchGenres = useCallback(
        async (search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                setError(null);
                const response = await getAdminGenres(accessToken, search);
                setGenres(response.data.data);
            } catch (error) {
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
                console.error('Error fetching genres:', error);
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchGenres(submittedSearch);
    }, [fetchGenres, submittedSearch]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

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
            alert(err.response?.data?.message || 'Không thể lưu thể loại.');
        }
    };

    const handleDelete = async (genreId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa thể loại này không?')) {
            try {
                await deleteGenreApi(genreId, accessToken);
                fetchGenres(submittedSearch);
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa thể loại!');
                console.error('Error deleting genre:', err);
            }
        }
    };

    // Phần render JSX sẽ được thay đổi
    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Thể loại ({genres.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-full sm:w-auto"
                >
                    + Thêm Thể loại mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo tên hoặc slug..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Tìm
                </button>
            </form>

            <div className="space-y-3">
                {/* Header cho danh sách - chỉ hiển thị trên desktop */}
                <div className="hidden md:grid grid-cols-3 gap-4 px-4 py-2 font-bold text-gray-600 bg-gray-50 rounded-lg">
                    <span>Tên Thể loại</span>
                    <span>Slug</span>
                    <span className="text-right">Hành động</span>
                </div>

                {/* Danh sách các thẻ */}
                {genres.length > 0 ? (
                    genres.map((genre) => (
                        <div
                            key={genre._id}
                            className="bg-white rounded-lg shadow-md p-4 grid grid-cols-2 md:grid-cols-3 gap-4 items-center"
                        >
                            {/* Dữ liệu cho mobile */}
                            <div className="md:hidden col-span-2 space-y-2">
                                <div>
                                    <span className="font-semibold">Tên:</span> {genre.name}
                                </div>
                                <div>
                                    <span className="font-semibold">Slug:</span> {genre.slug}
                                </div>
                            </div>
                            {/* Dữ liệu cho desktop */}
                            <span className="hidden md:block font-semibold text-gray-900">{genre.name}</span>
                            <span className="hidden md:block text-gray-600">{genre.slug}</span>

                            {/* Nút hành động */}
                            <div className="col-span-2 md:col-span-1 flex justify-end gap-4">
                                <button
                                    onClick={() => handleOpenForm(genre)}
                                    className="font-medium text-blue-600 hover:underline"
                                >
                                    Sửa
                                </button>
                                <button
                                    onClick={() => handleDelete(genre._id)}
                                    className="font-medium text-red-600 hover:underline"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500">Không tìm thấy thể loại nào.</p>
                )}
            </div>

            {isFormOpen && <GenreFormModal genreToEdit={editingGenre} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminGenresPage;
