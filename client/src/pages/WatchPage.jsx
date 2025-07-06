import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom'; // Thêm useParams, useNavigate
import { useSelector } from 'react-redux';
import {
    getMovieBySlug,
    getCommentsByMovieApi,
    createCommentApi,
    getHotMovies,
    getRecommendedMovies,
} from '../services/apiService';
import { FaStar, FaSun, FaMoon, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Component con cho hiển thị sao
const StarRating = ({ rating, size = 14 }) => (
    <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((num) => (
            <FaStar key={num} className={`${rating >= num ? 'text-yellow-400' : 'text-gray-500'}`} size={size} />
        ))}
    </div>
);

// Component con cho nhập sao
const StarRatingInput = ({ rating, onRating }) => (
    <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((num) => (
            <FaStar
                key={num}
                onClick={() => onRating(num)}
                className={`cursor-pointer transition-colors ${
                    rating >= num ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-300'
                }`}
                size={20}
            />
        ))}
    </div>
);

// Component con cho mỗi phim ở cột bên phải
const RelatedMovieItem = ({ movie }) => (
    <Link to={`/phim/${movie.slug}`} className="flex items-start gap-3 hover:bg-gray-700/50 p-2 rounded transition">
        <img src={movie.thumb_url} alt={movie.name} className="w-16 h-24 object-cover rounded flex-shrink-0" />
        <div className="flex-1">
            <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold line-clamp-2">{movie.name}</h4>
                {movie.averageRating > 0 && (
                    <div className="flex items-center gap-1 text-xs text-yellow-400">
                        <FaStar />
                        <span>{movie.averageRating.toFixed(1)}</span>
                    </div>
                )}
            </div>
            <p className="text-xs text-gray-400">{movie.year || 'N/A'}</p>
        </div>
    </Link>
);

const WatchPage = () => {
    const { movieSlug, episodeSlug } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated, accessToken } = useSelector((state) => state.auth);

    const [movie, setMovie] = useState(null);
    const [currentEpisode, setCurrentEpisode] = useState(null);
    const [selectedServer, setSelectedServer] = useState('');
    const [comments, setComments] = useState([]);
    const [hotMovies, setHotMovies] = useState([]);
    const [recommended, setRecommended] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newComment, setNewComment] = useState('');
    const [newRating, setNewRating] = useState(0);
    const [darkMode, setDarkMode] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [commentsPerPage] = useState(5); // Số bình luận trên mỗi trang
    const [totalComments, setTotalComments] = useState(0);

    const fetchData = useCallback(async () => {
        try {
            setIsLoading(true);
            console.log('Calling getMovieBySlug with slug:', movieSlug);
            const [movieRes, hotRes, recRes] = await Promise.all([
                getMovieBySlug(movieSlug),
                getHotMovies(),
                getRecommendedMovies(),
            ]);

            const movieData = movieRes.data.data;
            if (!movieData) throw new Error(`Không tìm thấy phim với slug: ${movieSlug}`);

            setMovie(movieData);
            setHotMovies(hotRes.data.data.filter((m) => m._id !== movieData._id).slice(0, 5));
            console.log('Hot Movies:', hotRes.data.data);
            setRecommended(recRes.data.data.filter((m) => m._id !== movieData._id).slice(0, 5));
            console.log('Recommended Movies:', recRes.data.data);
            setSelectedServer(movieData.episodes?.[0]?.server_name || '');

            let foundEpisode = null;
            if (movieData.episodes && Array.isArray(movieData.episodes)) {
                for (const server of movieData.episodes) {
                    const ep = server.server_data.find((e) => e.slug === episodeSlug);
                    if (ep) {
                        foundEpisode = ep;
                        break;
                    }
                }
            }
            setCurrentEpisode(foundEpisode);
            if (!foundEpisode) throw new Error(`Không tìm thấy tập phim với slug: ${episodeSlug}`);

            if (movieData._id) {
                const commentsRes = await getCommentsByMovieApi(movieData._id, currentPage, commentsPerPage);
                setComments(commentsRes.data.data || []);
                setTotalComments(commentsRes.data.total || 0);
            }
        } catch (err) {
            console.error('Fetch error:', err.message);
            setError(
                err.response?.status === 404
                    ? `Không tìm thấy tài nguyên: ${err.message}`
                    : err.message || 'Lỗi tải dữ liệu từ server.'
            );
        } finally {
            setIsLoading(false);
        }
    }, [movieSlug, episodeSlug, currentPage, commentsPerPage]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const episodeList = movie?.episodes?.find((s) => s.server_name === selectedServer)?.server_data || [];

    const handleNextEpisode = () => {
        const currentIndex = episodeList.findIndex((ep) => ep?.slug === currentEpisode?.slug);
        if (currentIndex !== -1 && currentIndex < episodeList.length - 1) {
            const nextEpisode = episodeList[currentIndex + 1];
            navigate(`/xem-phim/${movie.slug}/${nextEpisode.slug}`);
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) {
            setError('Vui lòng nhập nội dung bình luận.');
            return;
        }
        if (!isAuthenticated) {
            setError('Bạn cần đăng nhập để bình luận.');
            return;
        }

        try {
            const res = await createCommentApi(movie._id, { content: newComment, rating: newRating || 0 }, accessToken);
            setComments((prev) => [res.data.data, ...prev]); // Thêm bình luận mới vào đầu
            setNewComment('');
            setNewRating(0);
            setError(null);
            // Cập nhật lại trang 1 sau khi thêm bình luận
            setCurrentPage(1);
            fetchData(); // Tải lại bình luận với trang mới
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi khi gửi bình luận.');
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= Math.ceil(totalComments / commentsPerPage)) {
            setCurrentPage(newPage);
        }
    };

    const commonBoxClass = darkMode ? 'bg-gray-800/50 text-white' : 'bg-gray-100 text-black border border-gray-300';

    if (isLoading)
        return <div className="flex justify-center items-center h-screen bg-black text-white">Đang tải...</div>;
    if (error && !movie && !currentEpisode)
        return <div className="flex justify-center items-center h-screen bg-black text-red-500">{error}</div>;

    return (
        <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center blur-xl opacity-40"
                style={{ backgroundImage: `url(${movie.thumb_url})` }}
            ></div>
            <div className={`container mx-auto px-4 py-6 ${darkMode ? 'bg-black/80' : 'bg-white/90'}`}>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">
                        Xem Phim:{' '}
                        <Link to={`/phim/${movie.slug}`} className="text-green-400 hover:underline">
                            {movie.name}
                        </Link>{' '}
                        - {currentEpisode?.name || 'Không tìm thấy tập'}
                    </h1>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="text-lg p-2 rounded-full border border-gray-500 hover:bg-gray-700"
                    >
                        {darkMode ? <FaSun /> : <FaMoon />}
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <main className="lg:col-span-8">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl relative">
                            {currentEpisode?.video_url ? (
                                <iframe
                                    className="absolute top-0 left-0 w-full h-full"
                                    src={currentEpisode.video_url}
                                    title={currentEpisode.name || 'Video'}
                                    frameBorder="0"
                                    allow="autoplay; fullscreen"
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="flex justify-center items-center h-full text-red-500">
                                    Không tìm thấy nguồn video.
                                </div>
                            )}
                        </div>

                        <div className={`mt-4 p-4 rounded-lg ${commonBoxClass}`}>
                            <div className="flex flex-wrap items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <span>Chọn server:</span>
                                    <select
                                        value={selectedServer}
                                        onChange={(e) => setSelectedServer(e.target.value)}
                                        className={`${
                                            darkMode
                                                ? 'bg-gray-700 border-gray-600 text-white'
                                                : 'bg-white border-gray-300 text-black'
                                        } p-1 rounded`}
                                    >
                                        {movie.episodes.map((s) => (
                                            <option key={s.server_name} value={s.server_name}>
                                                {s.server_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button
                                    onClick={handleNextEpisode}
                                    className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 disabled:bg-gray-500"
                                    disabled={
                                        episodeList.findIndex((ep) => ep?.slug === currentEpisode?.slug) ===
                                        episodeList.length - 1
                                    }
                                >
                                    Tập tiếp theo
                                </button>
                            </div>
                        </div>

                        <div className={`mt-6 p-4 rounded-lg ${commonBoxClass}`}>
                            <h2 className="text-xl font-bold text-green-400">Danh sách tập</h2>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {Array.isArray(episodeList) && episodeList.length > 0 ? (
                                    episodeList.map((ep) => (
                                        <Link
                                            key={ep?.slug}
                                            to={`/xem-phim/${movie.slug}/${ep?.slug}`}
                                            className={`px-3 py-1 rounded text-sm border transition-all ${
                                                ep?.slug === currentEpisode?.slug
                                                    ? 'bg-green-600 text-white border-green-600 font-bold'
                                                    : `${
                                                          darkMode
                                                              ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600'
                                                              : 'bg-gray-200 text-black border-gray-300 hover:bg-gray-300'
                                                      }`
                                            }`}
                                        >
                                            {ep?.name || 'Tập không tên'}
                                        </Link>
                                    ))
                                ) : (
                                    <p className="text-gray-400">Không có tập nào cho server này.</p>
                                )}
                            </div>
                        </div>

                        <div className={`mt-6 p-4 rounded-lg ${commonBoxClass}`}>
                            <h2 className="text-xl font-bold text-green-400">Thông tin phim</h2>
                            <div className="text-sm text-gray-400 mt-2">
                                <span>Thể loại: {movie.genres?.map((g) => g.name).join(', ') || 'Đang cập nhật'}</span>{' '}
                                | <span>Quốc gia: {movie.country?.name || 'Đang cập nhật'}</span> |{' '}
                                <span>Số tập: {movie.episodes?.[0]?.server_data?.length || '?'}</span>
                            </div>
                            <p className="text-gray-300 mt-3 text-sm leading-relaxed">
                                {movie.content || 'Đang cập nhật mô tả...'}
                            </p>
                        </div>

                        <div className={`mt-6 p-4 rounded-lg ${commonBoxClass}`}>
                            <h3 className="text-xl font-bold text-green-400 mb-4">Bình luận</h3>
                            {isAuthenticated ? (
                                <form onSubmit={handleCommentSubmit} className="mb-6">
                                    <StarRatingInput rating={newRating} onRating={setNewRating} />
                                    <textarea
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        rows="3"
                                        placeholder={`Viết bình luận với tư cách ${user.username}...`}
                                        className={`${
                                            darkMode
                                                ? 'bg-gray-700 border-gray-600 text-white'
                                                : 'bg-white border-gray-300 text-black'
                                        } w-full p-3 mt-3 rounded focus:outline-none focus:ring-2 focus:ring-green-500`}
                                    ></textarea>
                                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                                    <button
                                        type="submit"
                                        className="mt-3 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
                                    >
                                        Gửi
                                    </button>
                                </form>
                            ) : (
                                <p>
                                    Bạn cần{' '}
                                    <Link to="/login" className="text-green-400 font-bold">
                                        đăng nhập
                                    </Link>{' '}
                                    để bình luận.
                                </p>
                            )}
                            <div className="space-y-6">
                                {Array.isArray(comments) && comments.length > 0 ? (
                                    comments.map((c) => (
                                        <div
                                            key={c?._id}
                                            className="flex items-start gap-4 pt-4 border-t border-gray-700"
                                        >
                                            <img
                                                src={
                                                    c?.user?.avatar ||
                                                    `https://ui-avatars.com/api/?name=${
                                                        c?.user?.username || 'Anonymous'
                                                    }`
                                                }
                                                alt={c?.user?.username || 'Anonymous'}
                                                className="w-11 h-11 rounded-full object-cover"
                                            />
                                            <div>
                                                <p className="font-bold">{c?.user?.username || 'Anonymous'}</p>
                                                <div className="my-1">
                                                    <StarRating rating={c?.rating || 0} />
                                                </div>
                                                <p className="text-sm text-gray-400 mb-1">
                                                    {c?.createdAt
                                                        ? new Date(c.createdAt).toLocaleString('vi-VN')
                                                        : 'Không có thời gian'}
                                                </p>
                                                <p className="text-gray-300 whitespace-pre-wrap">
                                                    {c?.content || 'Nội dung trống'}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-400">Chưa có bình luận nào.</p>
                                )}
                            </div>
                            {totalComments > commentsPerPage && (
                                <div className="flex justify-center items-center gap-4 mt-4">
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                                    >
                                        <FaChevronLeft />
                                    </button>
                                    <span className="text-sm text-gray-400">
                                        Trang {currentPage} / {Math.ceil(totalComments / commentsPerPage)}
                                    </span>
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === Math.ceil(totalComments / commentsPerPage)}
                                        className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50 hover:bg-gray-600"
                                    >
                                        <FaChevronRight />
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>

                    <aside className="w-full lg:col-span-4 flex-shrink-0 space-y-6">
                        <div className={commonBoxClass}>
                            <h3 className="text-lg font-bold mb-3 text-green-400">🔥 Phim hot</h3>
                            <div className="space-y-3 max-h-[50vh] overflow-y-auto scrollbar-hide">
                                {Array.isArray(hotMovies) && hotMovies.length > 0 ? (
                                    hotMovies.map((m) => <RelatedMovieItem key={m?._id} movie={m} />)
                                ) : (
                                    <p className="text-gray-400 text-sm">Không có phim hot.</p>
                                )}
                            </div>
                        </div>

                        <div className={commonBoxClass}>
                            <h3 className="text-lg font-bold mb-3 text-green-400">🎬 Phim đề xuất</h3>
                            <div className="space-y-3 max-h-[50vh] overflow-y-auto scrollbar-hide">
                                {Array.isArray(recommended) && recommended.length > 0 ? (
                                    recommended.map((m) => <RelatedMovieItem key={m?._id} movie={m} />)
                                ) : (
                                    <p className="text-gray-400 text-sm">Không có gợi ý.</p>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default WatchPage;
