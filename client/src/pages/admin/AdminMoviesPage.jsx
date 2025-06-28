import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminMovies, deleteMovieApi, createMovieApi, updateMovieApi } from '../../services/apiService';
import MovieFormModal from '../../components/admin/MovieFormModal';

const AdminMoviesPage = () => {
    const [movies, setMovies] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // State cho Form Thêm/Sửa
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState(null);

    // State cho chức năng Tìm kiếm
    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');

    const { accessToken } = useSelector((state) => state.auth);

    // Dùng useCallback để ổn định hàm fetchMovies
    const fetchMovies = useCallback(
        async (page = 1, search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                setError(null); // Reset lỗi mỗi khi fetch
                const response = await getAdminMovies(accessToken, page, search);
                setMovies(response.data.data);
                setPagination(response.data.pagination);
            } catch (error) {
                console.error('Không thể tải danh sách phim:', error);
                setError('Đã xảy ra lỗi khi tải dữ liệu.'); // <<< SỬA LỖI: Gọi setError khi có lỗi
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    // useEffect để fetch dữ liệu khi trang được tải hoặc khi có tìm kiếm mới
    useEffect(() => {
        fetchMovies(1, submittedSearch);
    }, [fetchMovies, submittedSearch]);

    // --- CÁC HÀM XỬ LÝ SỰ KIỆN ---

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
            fetchMovies(1, submittedSearch); // Tải lại trang đầu tiên của kết quả tìm kiếm hiện tại
        } catch (err) {
            console.error('Lỗi khi lưu phim:', err);
            const errorMsg = err.response?.data?.message || 'Không thể lưu phim, vui lòng thử lại.';
            alert(errorMsg);
        }
    };

    const handleDelete = async (movieId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bộ phim này không?')) {
            try {
                await deleteMovieApi(movieId, accessToken);
                fetchMovies(1, submittedSearch); // Tải lại trang đầu tiên của kết quả tìm kiếm hiện tại
            } catch (err) {
                console.error('Lỗi khi xóa phim:', err);
                alert('Đã xảy ra lỗi khi xóa phim!');
            }
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm); // Kích hoạt useEffect để tìm kiếm
    };

    // --- PHẦN JSX HIỂN THỊ GIAO DIỆN ---

    if (isLoading) {
        return <div className="text-center p-8">Đang tải danh sách phim...</div>;
    }

    if (error) {
        return <div className="text-center p-8 text-red-500">{error}</div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Phim ({pagination?.totalItems || 0})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    + Thêm Phim mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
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

            {/* Hiển thị Loading hoặc Lỗi hoặc Bảng dữ liệu */}
            {isLoading ? (
                <div className="text-center p-8 text-gray-500">Đang tải...</div>
            ) : error ? (
                <div className="text-center p-8 text-red-500">{error}</div>
            ) : (
                <div className="bg-white rounded-lg shadow-md overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Poster
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Tên Phim
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Năm
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Trạng thái
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Hành động
                                </th>
                            </tr>
                        </thead>
                        {/* SỬA LỖI: Thêm lại phần tbody để sử dụng `movies` và `handleDelete` */}
                        <tbody>
                            {movies.length > 0 ? (
                                movies.map((movie) => (
                                    <tr key={movie._id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="p-4">
                                            <img
                                                src={movie.thumb_url}
                                                alt={movie.name}
                                                className="w-16 h-24 object-cover rounded"
                                            />
                                        </td>
                                        <td className="px-6 py-4 font-semibold text-gray-900">{movie.name}</td>
                                        <td className="px-6 py-4">{movie.year}</td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                                    movie.status === 'published'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}
                                            >
                                                {movie.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleOpenForm(movie)}
                                                className="font-medium text-blue-600 hover:underline mr-4"
                                            >
                                                Sửa
                                            </button>
                                            <button
                                                onClick={() => handleDelete(movie._id)}
                                                className="font-medium text-red-600 hover:underline"
                                            >
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-8 text-gray-500">
                                        Không tìm thấy phim nào.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal Form */}
            {isFormOpen && <MovieFormModal movieToEdit={editingMovie} onSave={handleSave} onClose={handleCloseForm} />}
        </div>
    );
};

export default AdminMoviesPage;
