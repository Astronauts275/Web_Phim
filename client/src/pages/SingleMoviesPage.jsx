import React, { useState, useEffect } from 'react';
import { getPublicMovies } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';
import Pagination from '../components/common/Pagination'; // Đảm bảo component này đã được tạo

const SingleMoviesPage = () => {
    const [seriesMovies, setSeriesMovies] = useState([]);
    const [pagination, setPagination] = useState(null); // Khởi tạo là null
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSeriesMovies = async () => {
            try {
                setIsLoading(true);
                const response = await getPublicMovies(currentPage, 18, 'single');
                setSeriesMovies(response.data.data);
                setPagination(response.data.pagination); // <<< `pagination` được sử dụng
            } catch (err) {
                setError('Không thể tải danh sách phim bộ.');
                console.error('Lỗi khi tải phim bộ:', err); // <<< `err` được sử dụng
            } finally {
                setIsLoading(false);
            }
        };
        fetchSeriesMovies();
    }, [currentPage]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber); // <<< `handlePageChange` được sử dụng
    };

    if (isLoading) return <div className="text-center p-10 text-white">Đang tải...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-white">Phim Lẻ Mới Cập Nhật</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                {seriesMovies.map((movie) => (
                    // Thêm div này để grid layout có thể áp dụng gap đúng cách
                    <div key={movie._id} className="flex-shrink-0">
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>
            <div className="mt-8 flex justify-center">
                {/* Mở khóa và sử dụng component Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <Pagination
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        onPageChange={handlePageChange}
                    />
                )}
            </div>
        </div>
    );
};

export default SingleMoviesPage;
