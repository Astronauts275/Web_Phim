import React, { useState, useEffect, useRef } from 'react';
import { getPublicMovies } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';
import BannerSlider from '../components/common/BannerSlider';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Hàm render một section phim, không thay đổi
const renderMovieSection = (title, ref, movies, scroll) => (
    <div className="mb-10 group">
        <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
        <div className="relative">
            <button
                onClick={() => scroll(ref, 'left')}
                className="absolute hidden md:block left-0 md:-left-5 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
            >
                <FaChevronLeft />
            </button>
            <div ref={ref} className="flex overflow-x-auto space-x-4 px-2 scrollbar-hide scroll-smooth">
                {movies.map((movie) => (
                    <div key={movie._id} className="flex-shrink-0 w-[180px]">
                        <MovieCard movie={movie} />
                    </div>
                ))}
            </div>
            <button
                onClick={() => scroll(ref, 'right')}
                className="absolute hidden md:block right-0 md:-right-5 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
            >
                <FaChevronRight />
            </button>
        </div>
    </div>
);

const HomePage = () => {
    const [movies, setMovies] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    // SỬA LỖI: Thêm lại state cho phim đề xuất
    const [recommendedMovies, setRecommendedMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const moviesRef = useRef(null);
    const trendingRef = useRef(null);
    // SỬA LỖI: Thêm lại ref cho phim đề xuất
    const recommendedRef = useRef(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const response = await getPublicMovies(1, 30);
                const allMovies = response.data.data;

                setMovies(allMovies);
                // Trộn ngẫu nhiên để giả lập các danh sách khác nhau
                setTrendingMovies([...allMovies].sort(() => 0.5 - Math.random()).slice(0, 12));
                // SỬA LỖI: Thêm lại logic cho phim đề xuất
                setRecommendedMovies([...allMovies].sort(() => 0.5 - Math.random()).slice(0, 12));
            } catch (error) {
                console.error('Lỗi khi tải phim:', error);
                setError('Không thể tải danh sách phim.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovies();
    }, []);

    const scroll = (ref, direction) => {
        const container = ref.current;
        if (container) {
            const scrollAmount = container.clientWidth * 0.8;
            container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    if (isLoading)
        return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-white">Đang tải...</div>;
    if (error)
        return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-red-500">{error}</div>;

    return (
        <>
            <BannerSlider movies={trendingMovies} />
            <div className="w-full bg-[#0f0f0f] text-white">
                <div className="container mx-auto px-4 md:px-10 py-8">
                    {renderMovieSection('🔥 Phim Hot', trendingRef, trendingMovies, scroll)}
                    {/* SỬA LỖI: Thêm lại section phim đề xuất */}
                    {renderMovieSection('🌟 Phim Đề xuất', recommendedRef, recommendedMovies, scroll)}
                    {renderMovieSection('🎬 Phim Mới Cập Nhật', moviesRef, movies, scroll)}
                </div>
            </div>
        </>
    );
};

export default HomePage;
