import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieBySlug, getRecommendedMovies, getHotMovies } from '../services/apiService';
import ReactPlayer from 'react-player';
import { FaStar } from 'react-icons/fa';

const WatchPage = () => {
    const { movieSlug, episodeSlug } = useParams();
    const [movie, setMovie] = useState(null);
    const [currentEpisode, setCurrentEpisode] = useState(null);
    const [selectedServer, setSelectedServer] = useState('');
    const [recommended, setRecommended] = useState([]);
    const [hotMovies, setHotMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
                    const ep = server.server_data.find(e => e.slug === episodeSlug);
                    if (ep) {
                        found = ep;
                        break;
                    }
                }
                setCurrentEpisode(found || null);

                const [recRes, hotRes] = await Promise.all([
                    getRecommendedMovies(),
                    getHotMovies()
                ]);
                setRecommended(recRes.data.data || []);
                setHotMovies(hotRes.data.data || []);
            } catch (err) {
                setError('Lỗi tải dữ liệu phim.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [movieSlug, episodeSlug]);

    const episodeList = movie?.episodes?.find(s => s.server_name === selectedServer)?.server_data || [];

    if (loading) return <div className="text-white text-center py-10">Đang tải...</div>;
    if (error || !movie || !currentEpisode) return <div className="text-red-500 text-center py-10">{error || 'Không tìm thấy phim.'}</div>;

    return (
        <div className="bg-[#0f0f0f] min-h-screen text-white">
            <div className="relative bg-cover bg-center blur-md opacity-30 fixed inset-0 -z-10" style={{ backgroundImage: `url(${movie.thumb_url})` }}></div>

            <div className="max-w-[1280px] mx-auto px-4 pt-24 pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 space-y-6">
                        <div className="rounded overflow-hidden shadow-lg aspect-video">
                            <ReactPlayer url={currentEpisode.video_url} controls width="100%" height="100%" />
                        </div>

                        <div className="bg-[#1c1c1c] p-4 rounded shadow">
                            <h1 className="text-2xl font-bold text-green-400">{movie.name}</h1>
                            <div className="flex flex-wrap items-center text-sm text-gray-400 mt-1 gap-x-4">
                                <span>Quốc gia: {movie.country || 'Đang cập nhật'}</span>
                                <span>Thể loại: {movie.genre?.join(', ') || 'Đang cập nhật'}</span>
                                <span>Số tập: {movie.total_episodes || '?'}</span>
                            </div>
                            <div className="mt-2 text-yellow-400 flex items-center gap-1">
                                {[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400" />)}
                                <span className="ml-2 text-sm text-gray-300">5.0/5 (Đánh giá mẫu)</span>
                            </div>
                            <p className="text-sm text-gray-300 mt-3 leading-relaxed">{movie.description || 'Đang cập nhật mô tả...'}</p>
                        </div>

                        <div className="bg-[#1c1c1c] p-4 rounded shadow">
                            <div className="flex justify-between items-center mb-3">
                                <h2 className="text-xl font-semibold text-green-400">Danh sách tập</h2>
                                <select
                                    value={selectedServer}
                                    onChange={(e) => setSelectedServer(e.target.value)}
                                    className="bg-[#2a2a2a] text-white border border-gray-700 rounded p-1 text-sm"
                                >
                                    {movie.episodes.map((s) => (
                                        <option key={s.server_name} value={s.server_name}>{s.server_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {episodeList.map((ep) => (
                                    <Link
                                        key={ep.slug}
                                        to={`/xem-phim/${movie.slug}/${ep.slug}`}
                                        className={`px-3 py-1 rounded text-sm border ${{
                                            true: 'bg-green-600 text-white border-green-600',
                                            false: 'bg-[#2a2a32] text-gray-300 border-gray-600 hover:bg-gray-700'
                                        }[ep.slug === currentEpisode.slug]}`}
                                    >
                                        {ep.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="bg-[#1c1c1c] p-4 rounded shadow">
                            <h3 className="text-xl font-semibold text-green-400 mb-2">Bình luận</h3>
                            <textarea
                                className="w-full bg-[#2a2a2a] text-white p-2 rounded border border-gray-600 text-sm"
                                placeholder="Viết bình luận của bạn..."
                                rows={3}
                            ></textarea>
                            <button className="mt-2 bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded text-sm">
                                Gửi
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-[#1c1c1c] p-4 rounded shadow">
                            <h3 className="text-lg font-semibold text-green-400 mb-3">🎬 Phim đề xuất</h3>
                            {recommended.map((rec) => (
                                <Link to={`/phim/${rec.slug}`} key={rec._id} className="flex gap-3 mb-3 hover:bg-[#2a2a2a] p-2 rounded">
                                    <img src={rec.thumb_url} alt={rec.name} className="w-16 h-24 object-cover rounded" />
                                    <div>
                                        <h4 className="text-sm font-bold line-clamp-2 text-white">{rec.name}</h4>
                                        <p className="text-xs text-gray-400">{rec.year}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="bg-[#1c1c1c] p-4 rounded shadow">
                            <h3 className="text-lg font-semibold text-green-400 mb-3">🔥 Phim hot</h3>
                            {hotMovies.map((movie) => (
                                <Link to={`/phim/${movie.slug}`} key={movie._id} className="flex gap-3 mb-3 hover:bg-[#2a2a2a] p-2 rounded">
                                    <img src={movie.thumb_url} alt={movie.name} className="w-16 h-24 object-cover rounded" />
                                    <div>
                                        <h4 className="text-sm font-bold line-clamp-2 text-white">{movie.name}</h4>
                                        <p className="text-xs text-gray-400">{movie.year}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchPage;