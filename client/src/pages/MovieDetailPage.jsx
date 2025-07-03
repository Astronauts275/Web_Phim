import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieBySlug, getRecommendedMovies } from '../services/apiService'; // Lấy thêm phim đề xuất
import ReactPlayer from 'react-player';
import { FaPlay, FaTicketAlt, FaTimes } from 'react-icons/fa'; // Thêm icons
import MovieCard from '../components/common/MovieCard'; // Dùng lại MovieCard cho phim liên quan

const MovieDetailPage = () => {
    const { slug } = useParams();
    const [movie, setMovie] = useState(null);
    const [relatedMovies, setRelatedMovies] = useState([]); // State cho phim liên quan
    const [showTrailer, setShowTrailer] = useState(false); // State để bật/tắt modal trailer
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // useEffect để lấy dữ liệu chính của phim
    useEffect(() => {
        const fetchMovieDetail = async () => {
            if (!slug) return;
            try {
                window.scrollTo(0, 0); // Cuộn lên đầu trang mỗi khi đổi phim
                setIsLoading(true);
                setError(null);
                const response = await getMovieBySlug(slug);
                setMovie(response.data.data);
            } catch (err) {
                setError('Không tìm thấy phim hoặc có lỗi xảy ra.');
                console.error('Lỗi khi lấy chi tiết phim:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovieDetail();
    }, [slug]);

    // useEffect để lấy danh sách phim liên quan (Phim đề xuất)
    useEffect(() => {
        const fetchRelated = async () => {
            try {
                const response = await getRecommendedMovies();
                // Lọc ra phim hiện tại khỏi danh sách đề xuất
                setRelatedMovies(response.data.data.filter((m) => m.slug !== slug));
            } catch (err) {
                console.error('Lỗi khi lấy phim liên quan:', err);
            }
        };
        fetchRelated();
    }, [slug]);

    // Các trạng thái Loading / Error
    if (isLoading)
        return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-white">Đang tải...</div>;
    if (error)
        return <div className="flex justify-center items-center h-screen bg-[#0f0f0f] text-red-500">{error}</div>;
    if (!movie) return <div className="text-center p-10">Không có dữ liệu phim.</div>;

    const firstEpisodeUrl = `/xem-phim/${movie.slug}/${movie.episodes[0]?.server_data[0]?.slug}`;

    return (
        <div className="text-white">
            {/* Phần 1: Banner chính với ảnh nền */}
            <div className="relative w-full h-[60vh] md:h-[70vh]">
                {/* Ảnh nền mờ */}
                <img
                    src={movie.poster_url}
                    alt={movie.name}
                    className="absolute top-0 left-0 w-full h-full object-cover opacity-20"
                />
                {/* Lớp phủ Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-transparent"></div>

                <div className="relative container mx-auto px-4 h-full flex items-end pb-12">
                    <div className="flex flex-col md:flex-row items-center md:items-end gap-8 w-full">
                        {/* Ảnh thumb */}
                        <div className="flex-shrink-0 w-48 md:w-60 -mt-24 md:mt-0">
                            <img
                                src={movie.thumb_url}
                                alt={movie.name}
                                className="w-full h-auto rounded-lg shadow-2xl border-4 border-gray-700"
                            />
                        </div>

                        {/* Thông tin chính */}
                        <div className="flex-grow text-center md:text-left">
                            <h1 className="text-4xl lg:text-5xl font-bold drop-shadow-lg">{movie.name}</h1>
                            <h2 className="text-xl text-gray-400 mt-1 mb-4 drop-shadow-lg">
                                {movie.origin_name} ({movie.year})
                            </h2>

                            {/* Các nút hành động */}
                            <div className="flex justify-center md:justify-start gap-4">
                                <Link
                                    to={firstEpisodeUrl}
                                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-md transition duration-300"
                                >
                                    <FaPlay />
                                    <span>Xem Phim</span>
                                </Link>
                                <button
                                    onClick={() => setShowTrailer(true)}
                                    className="flex items-center gap-2 bg-gray-700/50 backdrop-blur-sm hover:bg-gray-600/70 text-white font-bold py-3 px-6 rounded-md transition duration-300"
                                >
                                    <FaTicketAlt />
                                    <span>Xem Trailer</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Phần 2: Nội dung chi tiết & Danh sách tập */}
            <div className="container mx-auto px-4 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Cột chính: Mô tả & Tập phim */}
                    <div className="lg:col-span-8">
                        {/* Mô tả phim */}
                        <div className="bg-[#1a1a1a] p-6 rounded-lg mb-8">
                            <h3 className="text-2xl font-semibold mb-3 border-l-4 border-green-500 pl-4">
                                Nội dung phim
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-justify">{movie.content}</p>
                        </div>

                        {/* Danh sách tập phim */}
                        {movie.episodes && movie.episodes.length > 0 && movie.episodes[0].server_data.length > 0 && (
                            <div className="bg-[#1a1a1a] p-6 rounded-lg">
                                <h3 className="text-2xl font-semibold mb-4 border-l-4 border-green-500 pl-4">
                                    Danh sách tập
                                </h3>
                                {movie.episodes.map((server) => (
                                    <div key={server.server_name} className="mb-4">
                                        <p className="text-gray-400 font-semibold mb-3">{server.server_name}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {server.server_data.map((episode) => (
                                                <Link
                                                    key={episode.slug}
                                                    to={`/xem-phim/${movie.slug}/${episode.slug}`}
                                                    className="px-4 py-2 rounded-md text-sm font-medium transition bg-[#333] hover:bg-green-600 hover:text-white"
                                                >
                                                    {episode.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Cột phụ: Thông tin thêm */}
                    <div className="lg:col-span-4">
                        <div className="bg-[#1a1a1a] p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-4">Thông tin</h3>
                            <div className="space-y-3 text-gray-300">
                                <p>
                                    <strong>Trạng thái:</strong>{' '}
                                    <span className="text-green-400">
                                        {movie.status === 'published' ? 'Đã phát hành' : 'Bản nháp'}
                                    </span>
                                </p>
                                <p>
                                    <strong>Quốc gia:</strong> {movie.country}
                                </p>
                                <p>
                                    <strong>Năm sản xuất:</strong> {movie.year}
                                </p>
                                <p>
                                    <strong>Lượt xem:</strong> {movie.views.toLocaleString('vi-VN')}
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    <strong>Thể loại:</strong>
                                    {movie.genres.map((genre) => (
                                        <Link
                                            to={`/the-loai/${genre.slug}`}
                                            key={genre._id}
                                            className="bg-gray-700 text-gray-200 px-3 py-1 rounded-full text-xs font-semibold hover:bg-green-600"
                                        >
                                            {genre.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Phần 3: Phim liên quan */}
                {relatedMovies.length > 0 && (
                    <div className="mt-12">
                        <h3 className="text-2xl font-semibold mb-4 border-l-4 border-green-500 pl-4">
                            Có thể bạn cũng thích
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {relatedMovies.slice(0, 6).map((relMovie) => (
                                <MovieCard key={relMovie._id} movie={relMovie} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Modal hiển thị trailer */}
            {showTrailer && (
                <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 p-4">
                    <div className="relative w-full max-w-4xl aspect-video">
                        <button
                            onClick={() => setShowTrailer(false)}
                            className="absolute -top-10 right-0 text-white text-3xl z-10"
                        >
                            <FaTimes />
                        </button>
                        <iframe
                            className="w-full h-full"
                            src={movie.trailer_url}
                            title={movie.name + ' Trailer'}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieDetailPage;
