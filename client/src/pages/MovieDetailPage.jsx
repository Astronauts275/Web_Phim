import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieBySlug } from '../services/apiService';

const LoadingSpinner = () => <div className="text-center p-10">Đang tải phim...</div>;

const MovieDetailPage = () => {
    const { slug } = useParams(); // Lấy slug từ URL
    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieDetail = async () => {
            try {
                setIsLoading(true);
                const response = await getMovieBySlug(slug);
                setMovie(response.data.data);
            } catch (err) {
                setError('Không tìm thấy phim hoặc có lỗi xảy ra.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        if (slug) {
            fetchMovieDetail();
        }
    }, [slug]); // useEffect sẽ chạy lại mỗi khi slug thay đổi

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    if (!movie) {
        return null; // Hoặc một component báo không có dữ liệu
    }

    return (
        <div className="container mx-auto p-4">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                    <img src={movie.poster_url} alt={movie.name} className="w-full rounded-lg shadow-lg" />
                </div>
                <div className="md:w-2/3">
                    <h1 className="text-4xl font-bold">{movie.name}</h1>
                    <h2 className="text-xl text-gray-500 mb-4">
                        {movie.origin_name} ({movie.year})
                    </h2>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {movie.genres.map((genre) => (
                            <span key={genre._id} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">
                                {genre.name}
                            </span>
                        ))}
                    </div>
                    <p className="text-lg leading-relaxed">{movie.content}</p>

                    {/* Khu vực xem phim sẽ được thêm vào ở task sau */}
                    <div className="mt-8">
                        <h3 className="text-2xl font-bold mb-4">Các tập phim</h3>
                        {/* Danh sách tập phim sẽ được render ở đây */}
                        <p>Sắp ra mắt...</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailPage;
