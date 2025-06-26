import React, { useState, useEffect } from 'react';
import { getPublicMovies } from '../services/apiService';
import MovieCard from '../components/MovieCard';

// Một component đơn giản để hiển thị khi đang tải
const LoadingSpinner = () => <div className="text-center p-10">Đang tải phim...</div>;

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setIsLoading(true);
                const response = await getPublicMovies();
                setMovies(response.data.data);
            } catch (err) {
                setError('Không thể tải danh sách phim.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovies();
    }, []); // Mảng rỗng đảm bảo useEffect chỉ chạy 1 lần

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Phim mới cập nhật</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} />
                ))}
            </div>
            {/* Sau này chúng ta sẽ thêm các nút phân trang ở đây */}
        </div>
    );
};

export default HomePage;
