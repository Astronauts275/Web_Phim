import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminMovies, deleteMovieApi, createMovieApi, updateMovieApi } from '../../services/apiService';
import MovieFormModal from '../../components/admin/MovieFormModal';

const AdminMoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const { accessToken } = useSelector((state) => state.auth);

    const fetchMovies = useCallback(
        async (page = 1, search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                setError(null);
                const response = await getAdminMovies(accessToken, page, search);
                setMovies(response.data.data);
                setPagination(response.data.pagination);
                setCurrentPage(page);
            } catch (error) {
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
                console.error('Error fetching movies:', error);
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchMovies(1, submittedSearch);
    }, [fetchMovies, submittedSearch]);

    const handleOpenForm = (movie = null) => {
        setEditingMovie(movie);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingMovie(null);
    };

    const handleSave = async (formData) => {
        try {
            if (editingMovie) {
                await updateMovieApi(editingMovie._id, formData, accessToken);
            } else {
                await createMovieApi(formData, accessToken);
            }
            handleCloseForm();
            fetchMovies(1, submittedSearch);
        } catch (err) {
            alert(err.response?.data?.message || 'Không thể lưu phim.');
        }
    };

    const handleDelete = async (movieId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bộ phim này không?')) {
            try {
                await deleteMovieApi(movieId, accessToken);
                fetchMovies(currentPage, submittedSearch);
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa phim!');
                console.error('Error deleting movie:', err);
            }
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

    const handlePageChange = (page) => {
        if (page !== currentPage && page >= 1 && page <= pagination.totalPages) {
            fetchMovies(page, submittedSearch);
        }
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Phim ({pagination?.totalItems || 0})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-full sm:w-auto"
                >
                    + Thêm Phim mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo tên phim..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Tìm
                </button>
            </form>

            {isLoading ? (
                <div className="text-center p-8 text-gray-500">Đang tải...</div>
            ) : error ? (
                <div className="text-center p-8 text-red-500">{error}</div>
            ) : (
                <>
                    {/* --- DANH SÁCH PHIM ĐÃ ĐƯỢC TÁI CẤU TRÚC --- */}
                    <div className="space-y-4">
                        {movies.length > 0 ? (
                            movies.map((movie) => (
                                <div
                                    key={movie._id}
                                    className="bg-white rounded-lg shadow-md p-4 flex flex-col md:flex-row md:items-center gap-4"
                                >
                                    <img
                                        src={movie.thumb_url}
                                        alt={movie.name}
                                        className="w-20 h-28 object-cover rounded flex-shrink-0"
                                    />
                                    <div className="flex-grow">
                                        <p className="font-bold text-lg text-gray-900">{movie.name}</p>
                                        <p className="text-sm text-gray-500">
                                            {movie.origin_name} ({movie.year})
                                        </p>
                                    </div>
                                    <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-4">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                movie.status === 'published'
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}
                                        >
                                            {movie.status === 'published' ? 'Công khai' : 'Bản nháp'}
                                        </span>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => handleOpenForm(movie)}
                                                className="font-medium text-blue-600 hover:underline"
                                            >
                                                Sửa
                                            </button>
                                            <button
                                                onClick={() => handleDelete(movie._id)}
                                                className="font-medium text-red-600 hover:underline"
                                            >
                                                Xóa
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center py-8 text-gray-500">Không tìm thấy phim nào.</p>
                        )}
                    </div>

                    {/* Phân trang */}
                    {pagination?.totalPages > 1 && (
                        <div className="flex justify-center mt-6 space-x-1">
                            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => handlePageChange(page)}
                                    className={`px-3 py-1 rounded ${
                                        page === currentPage
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    )}
                </>
            )}
            {isFormOpen && <MovieFormModal movieToEdit={editingMovie} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminMoviesPage;
