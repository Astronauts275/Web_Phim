import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieBySlug } from '../services/apiService';
import ReactPlayer from 'react-player';
import { FaArrowLeft } from 'react-icons/fa';

const WatchPage = () => {
    const { movieSlug, episodeSlug } = useParams();
    const [movie, setMovie] = useState(null);
    const [currentEpisode, setCurrentEpisode] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieData = async () => {
            if (!movieSlug) return;
            try {
                setIsLoading(true);
                const response = await getMovieBySlug(movieSlug);
                const movieData = response.data.data;
                setMovie(movieData);

                let foundEpisode = null;
                for (const server of movieData.episodes) {
                    const ep = server.server_data.find((e) => e.slug === episodeSlug);
                    if (ep) {
                        foundEpisode = ep;
                        break;
                    }
                }

                if (foundEpisode) {
                    setCurrentEpisode(foundEpisode);
                } else {
                    setError('Không tìm thấy tập phim này.');
                }
            } catch (err) {
                console.error('Lỗi khi tải dữ liệu phim:', err);
                setError('Không thể tải thông tin phim.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMovieData();
    }, [movieSlug, episodeSlug]);

    if (isLoading) {
        return <div className="text-center p-10">Đang tải...</div>;
    }

    if (error) {
        return (
            <div className="text-center p-10 text-red-500">
                <h1>Lỗi: {error}</h1>
            </div>
        );
    }

    if (!movie || !currentEpisode) {
        return (
            <div className="text-center p-10">
                <h1>Không có dữ liệu.</h1>
            </div>
        );
    }

    return (
        // Bỏ các class full màn hình, component sẽ tự động nằm trong layout cha
        <div className="text-gray-800">
            <div className="lg:flex lg:gap-8">
                {/* Phần player chính */}
                <div className="lg:flex-grow">
                    <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
                        <ReactPlayer
                            key={currentEpisode.video_url}
                            url={currentEpisode.video_url}
                            controls={true}
                            width="100%"
                            height="100%"
                        />
                    </div>
                    <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
                        <h1 className="text-3xl font-bold">{movie.name}</h1>
                        <h2 className="text-xl text-green-600">{currentEpisode.name}</h2>
                    </div>
                </div>

                {/* Thanh danh sách tập phim */}
                <div className="lg:w-1/4 mt-8 lg:mt-0">
                    <div className="bg-white rounded-lg p-4 max-h-[60vh] overflow-y-auto shadow-md">
                        <h3 className="font-bold text-lg mb-4">Danh sách tập</h3>
                        {movie.episodes.map((server) => (
                            <div key={server.server_name} className="mb-4">
                                <p className="text-gray-500 font-semibold mb-2">{server.server_name}</p>
                                <div className="flex flex-col gap-2">
                                    {server.server_data.map((episode) => (
                                        <Link
                                            key={episode.slug}
                                            to={`/xem-phim/${movie.slug}/${episode.slug}`}
                                            className={`block w-full text-left px-3 py-2 rounded text-sm transition ${
                                                episode.slug === currentEpisode.slug
                                                    ? 'bg-green-600 text-white font-bold'
                                                    : 'bg-gray-200 hover:bg-gray-300'
                                            }`}
                                        >
                                            {episode.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WatchPage;
