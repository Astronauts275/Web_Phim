import React, { useState, useEffect, useRef } from 'react';
import { getRecommendedMovies, getNewlyUpdatedMovies, getHotMovies, getBannerMovies } from '../services/apiService'; // Import hàm mới
import MovieCard from '../components/common/MovieCard';
import BannerSlider from '../components/common/BannerSlider';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import BackToTopButton from '../components/common/BackToTopButton';

// TopActors component không thay đổi, giữ nguyên
import ns1 from '../assets/actors/ns1.jpg';
import ns2 from '../assets/actors/ns2.jpg';
import ns3 from '../assets/actors/ns3.jpg';
import ns4 from '../assets/actors/ns4.jpg';
import ns5 from '../assets/actors/ns5.jpg';
import ns6 from '../assets/actors/ns6.jpg';
import ns7 from '../assets/actors/ns7.jpg';
import ns8 from '../assets/actors/ns8.jpg';

const MovieSection = ({ title, refObj, movies, scroll }) => {
    // Component này không thay đổi
    if (!movies || movies.length === 0) return null; // Không hiển thị nếu không có phim

    return (
        <div className="mb-10 group">
            <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
            <div className="relative">
                <button
                    onClick={() => scroll(refObj, 'left')}
                    className="absolute hidden md:block left-0 md:-left-5 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
                >
                    <FaChevronLeft />
                </button>
                <div ref={refObj} className="flex overflow-x-auto space-x-4 px-2 scrollbar-hide scroll-smooth">
                    {movies.map((movie) => (
                        <div key={movie._id} className="flex-shrink-0 w-[180px]">
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => scroll(refObj, 'right')}
                    className="absolute hidden md:block right-0 md:-right-5 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
                >
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
};

const TopActors = () => {
    // Component này không thay đổi
    const baseActors = [
        { name: 'Diễn viên 1', image: ns1 },
        { name: 'Diễn viên 2', image: ns2 },
        { name: 'Diễn viên 3', image: ns3 },
        { name: 'Diễn viên 4', image: ns4 },
        { name: 'Diễn viên 5', image: ns5 },
        { name: 'Diễn viên 6', image: ns6 },
        { name: 'Diễn viên 7', image: ns7 },
        { name: 'Diễn viên 8', image: ns8 },
    ];
    const actors = [...baseActors, ...baseActors];
    const scrollRef = useRef(null);
    useEffect(() => {
        const scroll = () => {
            if (!scrollRef.current) return;
            const { scrollLeft, scrollWidth } = scrollRef.current;
            if (scrollLeft >= scrollWidth / 2) {
                scrollRef.current.scrollLeft = 0;
            } else {
                scrollRef.current.scrollLeft += 0.5;
            }
        };
        const interval = setInterval(scroll, 16);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mb-12">
            <h2 className="text-xl md:text-2xl font-bold mb-4">🌟 Top Diễn Viên Được Yêu Thích Nhất</h2>
            <div ref={scrollRef} className="flex overflow-x-hidden gap-6 px-2 scroll-smooth">
                {actors.map((actor, index) => (
                    <div key={index} className="flex-shrink-0 w-[200px] text-center">
                        <div className="relative w-[180px] h-[180px] mx-auto">
                            <img
                                src={actor.image}
                                alt={actor.name}
                                className="w-full h-full rounded-full object-cover border-4 border-green-500 shadow-lg hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <p className="mt-3 text-base font-medium text-white hover:text-green-400 transition-colors">
                            {actor.name}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- PHẦN LOGIC CHÍNH ĐÃ ĐƯỢC SỬA LẠI ---
const HomePage = () => {
    // State riêng cho từng mục
    const [bannerMovies, setBannerMovies] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [recommendedMovies, setRecommendedMovies] = useState([]);
    const [newlyUpdatedMovies, setNewlyUpdatedMovies] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Ref cho từng khu vực cuộn
    const trendingRef = useRef(null);
    const recommendedRef = useRef(null);
    const newlyUpdatedRef = useRef(null);

    useEffect(() => {
        const fetchHomePageData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const [bannerResponse, hotResponse, recommendedResponse, newlyUpdatedResponse] = await Promise.all([
                    getBannerMovies(),
                    getHotMovies(),
                    getRecommendedMovies(),
                    getNewlyUpdatedMovies(),
                ]);

                // Gán dữ liệu cho từng state tương ứng
                setBannerMovies(bannerResponse.data.data);
                setTrendingMovies(hotResponse.data.data);
                setRecommendedMovies(recommendedResponse.data.data);
                setNewlyUpdatedMovies(newlyUpdatedResponse.data.data);
            } catch (err) {
                console.error('Lỗi khi tải dữ liệu trang chủ:', err);
                setError(err.response?.data?.message || 'Không thể tải dữ liệu.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchHomePageData();
    }, []); // Chỉ chạy 1 lần khi component được mount

    const scroll = (ref, direction) => {
        const container = ref.current;
        if (container) {
            const scrollAmount = container.clientWidth * 0.8;
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-white">Đang tải...</div>;
    }

    if (error) {
        // Hiển thị thông báo lỗi nếu có
        return <div className="container mx-auto p-4 text-center text-red-500">{error}</div>;
    }

    return (
        <>
            <BannerSlider movies={bannerMovies} />
            <div className="w-full bg-[#0f0f0f] text-white">
                <div className="container mx-auto px-4 md:px-10 py-8">
                    {/* Truyền đúng state cho từng mục */}
                    <MovieSection title="🔥 Phim Hot" refObj={trendingRef} movies={trendingMovies} scroll={scroll} />
                    <MovieSection
                        title="🌟 Phim Đề xuất"
                        refObj={recommendedRef}
                        movies={recommendedMovies}
                        scroll={scroll}
                    />
                    <MovieSection
                        title="🎬 Phim Mới Cập Nhật"
                        refObj={newlyUpdatedRef}
                        movies={newlyUpdatedMovies}
                        scroll={scroll}
                    />
                    <TopActors />
                </div>
                <BackToTopButton />
            </div>
        </>
    );
};

export default HomePage;
