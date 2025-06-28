import React, { useState, useEffect } from 'react';
import { getPublicMovies } from '../services/apiService';
import MovieCard from '../components/MovieCard';

// Component đơn giản để hiển thị khi đang tải
const LoadingSpinner = () => (
    <div className="text-center p-10">
        <p className="text-xl text-gray-500">Đang tải phim, vui lòng chờ...</p>
    </div>
);

// Component đơn giản để hiển thị khi có lỗi
const ErrorDisplay = ({ message }) => (
    <div className="text-center p-10">
        <p className="text-xl text-red-500">{message}</p>
    </div>
);

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // useEffect sẽ chạy một lần duy nhất khi component được render lần đầu
    useEffect(() => {
        // Định nghĩa một hàm async bên trong để gọi API
        const fetchMovies = async () => {
            try {
                // Bước 1: Báo cho UI biết là đang tải dữ liệu
                setIsLoading(true);
                setError(null);

                // Bước 2: Gọi hàm API từ service
                const response = await getPublicMovies();

                // Bước 3: Cập nhật state với dữ liệu nhận được
                setMovies(response.data.data);
            } catch (err) {
                // Bước 4 (nếu có lỗi): Cập nhật state lỗi
                setError('Không thể tải danh sách phim. Vui lòng thử lại sau.');
                console.error('Lỗi khi lấy danh sách phim:', err);
            } finally {
                // Bước 5: Luôn luôn tắt trạng thái loading sau khi hoàn tất
                setIsLoading(false);
            }
        };

        fetchMovies(); // Gọi hàm để bắt đầu quá trình
    }, []); // Mảng rỗng `[]` đảm bảo useEffect chỉ chạy 1 lần

    // Render giao diện dựa trên các state
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorDisplay message={error} />;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Phim mới cập nhật</h1>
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
