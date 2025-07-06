// client/src/components/common/BannerSlider.jsx

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link } from 'react-router-dom';
import { FaPlay, FaStar } from 'react-icons/fa';

const BannerSlider = ({ movies }) => {
    // Nếu không có phim thì không hiển thị banner
    if (!movies || movies.length === 0) {
        return null;
    }

    return (
        <div className="w-full">
            <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                navigation
                pagination={{ clickable: true }}
                className="w-full h-[500px] md:h-[600px] lg:h-[700px]"
            >
                {movies.map((movie) => (
                    <SwiperSlide key={movie._id}>
                        <div
                            className="relative w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${movie.poster_url})` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent z-10" />

                            <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-24 max-w-4xl text-white">
                                <div className="mb-6">
                                    <h2 className="text-4xl md:text-5xl font-extrabold leading-snug mb-3 drop-shadow-lg">
                                        {movie.name}
                                    </h2>
                                    <p className="text-base md:text-lg text-gray-200 max-w-xl drop-shadow line-clamp-3">
                                        {movie.content}
                                    </p>
                                </div>

                                <div className="flex items-center gap-x-4 gap-y-2 text-sm text-white/90 mb-6 flex-wrap">
                                    <span className="border border-white/40 px-2 py-1 rounded flex items-center gap-1">
                                        <FaStar className="text-yellow-400" /> {(movie.views / 1000).toFixed(1)}k views
                                    </span>

                                    {/* Link đến trang lọc theo Năm */}
                                    <Link
                                        to={`/tim-kiem?year=${movie.year}`}
                                        className="hover:text-green-400 transition-colors font-semibold"
                                    >
                                        {movie.year}
                                    </Link>

                                    {/* Link đến trang Phim Lẻ hoặc Phim Bộ */}
                                    <Link
                                        to={movie.type === 'single' ? '/phim-le' : '/phim-bo'}
                                        className="capitalize hover:text-green-400 transition-colors font-semibold"
                                    >
                                        {movie.type === 'single' ? 'Phim Lẻ' : 'Phim Bộ'}
                                    </Link>

                                    {/* Link đến trang lọc theo Quốc gia */}
                                    {movie.country && (
                                        <Link
                                            to={`/tim-kiem?country=${movie.country.slug}`}
                                            className="hover:text-green-400 transition-colors font-semibold"
                                        >
                                            {movie.country.name}
                                        </Link>
                                    )}
                                </div>

                                {/* Thể loại (Link đến trang thể loại riêng) */}
                                <div className="flex items-center gap-2 flex-wrap mb-6">
                                    {movie.genres?.slice(0, 3).map((genre) => (
                                        <Link
                                            key={genre._id}
                                            to={`/the-loai/${genre.slug}`}
                                            className="bg-white/10 px-3 py-1 rounded-full text-xs hover:bg-green-500 hover:text-white transition-colors"
                                        >
                                            {genre.name}
                                        </Link>
                                    ))}
                                </div>

                                <Link
                                    to={`/phim/${movie.slug}`}
                                    className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition w-fit"
                                >
                                    <FaPlay className="text-black" />
                                    Xem ngay
                                </Link>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#0f0f0f] z-10" />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default BannerSlider;
