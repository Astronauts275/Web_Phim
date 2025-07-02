import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieBySlug } from '../services/apiService';

const MovieDetailPage = () => {
    const { slug } = useParams();
    const [movie, setMovie] = useState(null);
    const [isLoading, setIsLoading] = useState(true); // Thêm state loading
    const [error, setError] = useState(null); // Thêm state error

    // --- SỬA LỖI: Thêm lại toàn bộ logic vào useEffect ---
    useEffect(() => {
        // Chỉ gọi API khi có slug
        if (slug) {
            const fetchMovieDetail = async () => {
                try {
                    setIsLoading(true);
                    setError(null);
                    const response = await getMovieBySlug(slug);
                    setMovie(response.data.data); // Dùng setMovie ở đây
                } catch (err) {
                    setError('Không tìm thấy phim hoặc có lỗi xảy ra.');
                    console.error('Lỗi khi lấy chi tiết phim:', err);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchMovieDetail();
        }
    }, [slug]); // useEffect sẽ chạy lại mỗi khi slug thay đổi

    // Xử lý các trạng thái loading và error
    if (isLoading) {
        return <div className="text-center p-10">Đang tải chi tiết phim...</div>;
    }
    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }
    // Xử lý trường hợp không tìm thấy phim
    if (!movie) {
        return <div className="text-center p-10">Không có dữ liệu phim.</div>;
    }

    return (
        <div className="container mx-auto p-4 text-gray-800">
            {/* --- KHU VỰC THÔNG TIN PHIM --- */}
            <div className="flex flex-col md:flex-row gap-8 mb-10">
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
                            <span
                                key={genre._id}
                                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold"
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>
                    <p className="text-base leading-relaxed text-gray-600">{movie.content}</p>
                </div>
            </div>

            {/* --- KHU VỰC CHỌN TẬP PHIM --- */}
            {movie.episodes &&
                movie.episodes.map((server, index) => (
                    <div key={index} className="mb-6">
                        <h3 className="text-xl font-semibold mb-3 border-l-4 border-blue-500 pl-3">
                            {server.server_name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {server.server_data.map((episode) => (
                                <Link
                                    key={episode.slug}
                                    to={`/xem-phim/${movie.slug}/${episode.slug}`}
                                    className="px-4 py-2 rounded-md text-sm transition bg-gray-200 hover:bg-blue-600 hover:text-white"
                                >
                                    {episode.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
        </div>
    );
};

export default MovieDetailPage;
