import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getMovieBySlug, getRecommendedMovies, getHotMovies } from '../services/apiService';
import ReactPlayer from 'react-player';
import { FaSun, FaMoon, FaStar } from 'react-icons/fa';

const WatchPage = () => {
    const { movieSlug, episodeSlug } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [currentEpisode, setCurrentEpisode] = useState(null);
    const [selectedServer, setSelectedServer] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [recommended, setRecommended] = useState([]);
    const [hotMovies, setHotMovies] = useState([]);
    const [darkMode, setDarkMode] = useState(true);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [comments, setComments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await getMovieBySlug(movieSlug);
                const movieData = res.data.data;
                setMovie(movieData);
                setSelectedServer(movieData.episodes?.[0]?.server_name || '');

                let found = null;
                for (const server of movieData.episodes) {
                    const ep = server.server_data.find((e) => e.slug === episodeSlug);
                    console.log(`So sánh: DB slug: "${ep.slug}" vs URL slug: "${episodeSlug}"`);
                    if (ep.slug.trim() === episodeSlug.trim()) {
                        found = ep;
                        break;
                    }
                }
                setCurrentEpisode(found || null);

                const [recRes, hotRes] = await Promise.all([getRecommendedMovies(), getHotMovies()]);
                setRecommended(recRes.data.data || []);
                setHotMovies(hotRes.data.data || []);
            } catch (err) {
                console.error('Lỗi chi tiết khi tải dữ liệu:', err); // <-- Thêm dòng này
                setError('Lỗi tải dữ liệu phim.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [movieSlug, episodeSlug]);

    const episodeList = movie?.episodes?.find((s) => s.server_name === selectedServer)?.server_data || [];

    const handleNextEpisode = () => {
        const currentIndex = episodeList.findIndex((ep) => ep.slug === currentEpisode.slug);
        if (currentIndex !== -1 && currentIndex < episodeList.length - 1) {
            const nextEpisode = episodeList[currentIndex + 1];
            navigate(`/xem-phim/${movie.slug}/${nextEpisode.slug}`);
        }
    };

    const handleRating = (value) => {
        setRating(value);
    };

    const handleCommentSubmit = () => {
        if (comment.trim()) {
            setComments((prev) => [...prev, { text: comment, rating }]);
            setComment('');
            setRating(0);
        }
    };

    const commonBoxClass = darkMode ? 'bg-[#1c1b22]/80 text-white' : 'bg-gray-100 text-black border border-gray-300';

    if (loading) return <div className="text-center text-white py-10">Đang tải...</div>;
    if (error || !movie || !currentEpisode)
        return <div className="text-center text-red-500 py-10">{error || 'Không tìm thấy phim.'}</div>;

    return (
        <div className={`relative min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <div
                className="absolute inset-0 -z-10 bg-cover bg-center blur-xl opacity-40"
                style={{ backgroundImage: `url(${movie.thumb_url})` }}
            ></div>
            <div className={`${darkMode ? 'bg-black/80' : 'bg-white/90'} min-h-screen`}>
                <div className="flex justify-between items-center p-4 max-w-[1300px] mx-auto">
                    <h1 className="text-xl font-bold">
                        Xem Phim: {movie.name} - {currentEpisode.name}
                    </h1>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="text-lg p-2 rounded-full border border-gray-500 hover:bg-gray-700"
                    >
                        {darkMode ? <FaSun /> : <FaMoon />}
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row max-w-[1300px] mx-auto px-4 gap-6">
                    <div className="flex-1">
                        <div className="rounded-md overflow-hidden shadow-xl aspect-video bg-black relative">
                            <iframe
                                // Thêm các class này vào iframe
                                className="absolute top-0 left-0 w-full h-full"
                                src={currentEpisode.video_url}
                                title={currentEpisode.name}
                                frameBorder="0"
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <div className="mt-3 text-sm flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span>Chọn server:</span>
                                <select
                                    value={selectedServer}
                                    onChange={(e) => setSelectedServer(e.target.value)}
                                    className="bg-[#1a1a1f] border border-gray-600 text-white p-1 rounded"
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
                                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                            >
                                Tập tiếp theo
                            </button>
                        </div>

                        <div className={`mt-6 rounded p-4 shadow-md ${commonBoxClass}`}>
                            <h2 className="text-lg font-semibold mb-3 text-green-400 uppercase">Danh sách tập</h2>
                            <div className="flex flex-wrap gap-2 overflow-x-auto max-h-[200px]">
                                {episodeList.map((ep) => (
                                    <Link
                                        key={ep.slug}
                                        to={`/xem-phim/${movie.slug}/${ep.slug}`}
                                        className={`px-3 py-1 rounded text-sm border transition-all ${
                                            ep.slug === currentEpisode.slug
                                                ? 'bg-green-600 text-white border-green-600 font-bold'
                                                : 'bg-[#2a2a32] text-gray-200 border-gray-600 hover:bg-gray-700'
                                        }`}
                                    >
                                        {ep.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className={`mt-6 rounded p-5 shadow-md ${commonBoxClass}`}>
                            <h2 className="text-xl font-bold text-green-400">Thông tin phim</h2>
                            <div className="text-sm text-gray-400 mt-1">
                                <span>Thể loại: {movie.genre?.join(', ') || 'Đang cập nhật'}</span> |{' '}
                                <span>Quốc gia: {movie.country || 'Đang cập nhật'}</span> |{' '}
                                <span>Số tập: {movie.total_episodes || '?'}</span>
                            </div>
                            <p className="text-gray-300 mt-3 text-sm leading-relaxed">
                                {movie.description || 'Đang cập nhật mô tả...'}
                            </p>
                        </div>

                        <div className={`mt-6 rounded p-5 shadow-md ${commonBoxClass}`}>
                            <h2 className="text-xl font-bold text-green-400 mb-3">Đánh giá & Bình luận</h2>
                            <div className="flex items-center gap-2 mb-2">
                                {[1, 2, 3, 4, 5].map((num) => (
                                    <FaStar
                                        key={num}
                                        onClick={() => handleRating(num)}
                                        className={`cursor-pointer ${
                                            rating >= num ? 'text-yellow-400' : 'text-gray-500'
                                        }`}
                                    />
                                ))}
                            </div>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                rows="3"
                                placeholder="Viết bình luận của bạn..."
                                className="w-full p-2 rounded bg-[#2a2a32] text-white border border-gray-600"
                            ></textarea>
                            <button
                                onClick={handleCommentSubmit}
                                className="mt-2 bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                            >
                                Gửi
                            </button>

                            <div className="mt-4 space-y-3">
                                {comments.map((c, idx) => (
                                    <div key={idx} className="border-t border-gray-600 pt-2">
                                        <div className="flex items-center gap-1 mb-1">
                                            {[1, 2, 3, 4, 5].map((num) => (
                                                <FaStar
                                                    key={num}
                                                    className={`${
                                                        c.rating >= num ? 'text-yellow-400' : 'text-gray-500'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                        <p className="text-sm text-gray-300">{c.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:block w-full max-w-[300px] mt-6 lg:mt-0 space-y-6">
                        <div className={commonBoxClass}>
                            <h3 className="text-lg font-bold mb-3 text-green-400">🎬 Phim đề xuất</h3>
                            {recommended.length === 0 ? (
                                <p className="text-gray-400 text-sm">Không có gợi ý.</p>
                            ) : (
                                <div className="space-y-3">
                                    {recommended.map((rec) => (
                                        <Link
                                            to={`/phim/${rec.slug}`}
                                            key={rec._id}
                                            className="flex items-start gap-3 hover:bg-[#2a2a32] p-2 rounded transition"
                                        >
                                            <img
                                                src={rec.thumb_url}
                                                alt={rec.name}
                                                className="w-16 h-24 object-cover rounded"
                                            />
                                            <div>
                                                <h4 className="text-sm font-semibold line-clamp-2 hover:text-green-400">
                                                    {rec.name}
                                                </h4>
                                                <p className="text-xs text-gray-400">{rec.year || 'N/A'}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className={commonBoxClass}>
                            <h3 className="text-lg font-bold mb-3 text-green-400">🔥 Phim hot</h3>
                            {hotMovies.length === 0 ? (
                                <p className="text-gray-400 text-sm">Không có phim hot.</p>
                            ) : (
                                <div className="space-y-3">
                                    {hotMovies.map((movie) => (
                                        <Link
                                            to={`/phim/${movie.slug}`}
                                            key={movie._id}
                                            className="flex items-start gap-3 hover:bg-[#2a2a32] p-2 rounded transition"
                                        >
                                            <img
                                                src={movie.thumb_url}
                                                alt={movie.name}
                                                className="w-16 h-24 object-cover rounded"
                                            />
                                            <div>
                                                <h4 className="text-sm font-semibold line-clamp-2">{movie.name}</h4>
                                                <p className="text-xs text-gray-400">{movie.year || 'N/A'}</p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchPage;
