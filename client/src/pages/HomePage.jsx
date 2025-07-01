import React, { useState, useEffect, useRef } from 'react';
import { getPublicMovies } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';
import BannerSlider from '../components/common/BannerSlider';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);
  const trendingRef = useRef(null);
  const recommendedRef = useRef(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await getPublicMovies();
        setMovies(response.data.data);
        setTrendingMovies(response.data.data.slice(0, 10));
        setRecommendedMovies(response.data.data.slice(10, 20));
      } catch (err) {
        setError('Không thể tải danh sách phim.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const scroll = (ref, direction) => {
    const container = ref.current;
    const scrollAmount = 320;
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderMovieSection = (title, ref, data) => (
    <div className="mb-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
      <div className="relative">
        <button
          onClick={() => scroll(ref, 'left')}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black text-white p-2 rounded-full"
        >
          <FaChevronLeft />
        </button>

        <div
          ref={ref}
          className="flex overflow-x-auto space-x-4 px-6 scrollbar-hide scroll-smooth"
        >
          {isLoading ? (
            <p className="text-gray-400">Đang tải...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            data.map((movie) => (
              <div key={movie._id} className="flex-shrink-0 w-[180px]">
                <MovieCard movie={movie} />
              </div>
            ))
          )}
        </div>

        <button
          onClick={() => scroll(ref, 'right')}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 hover:bg-black text-white p-2 rounded-full"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );

  return (
    <>
      <BannerSlider />
      <div className="pt-[60px] w-full bg-[#0f0f0f] text-white min-h-screen">
        <div className="grid grid-cols-12 px-4 md:px-10 lg:px-16 mt-6">
          <div className="hidden lg:block col-span-1" />

          <div className="col-span-12 lg:col-span-10">
            {renderMovieSection('🎬 Phim mới cập nhật', scrollRef, movies)}
            {renderMovieSection('🔥 Top phim hot', trendingRef, trendingMovies)}
            {renderMovieSection('🌟 Phim đề xuất', recommendedRef, recommendedMovies)}
          </div>

          <div className="hidden lg:block col-span-1" />
        </div>
      </div>
    </>
  );
};

export default HomePage;
