import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMoviesByGenreSlug } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';

const GenrePage = () => {
    const { genreSlug } = useParams();
    const [movies, setMovies] = useState([]);
    const [genreName, setGenreName] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            if (!genreSlug) return;
            try {
                setIsLoading(true);
                setError(null); // Reset lỗi
                const response = await getMoviesByGenreSlug(genreSlug);
                setMovies(response.data.data.movies);
                setGenreName(response.data.data.genre.name);
            } catch (err) {
                console.error('Lỗi khi tải phim theo thể loại:', err);
                setError('Không thể tải dữ liệu cho thể loại này.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovies();
    }, [genreSlug]);

    if (isLoading) {
        return <div className="text-center p-10">Đang tải phim...</div>;
    }

    if (error) {
        return <div className="text-center p-10 text-red-500">{error}</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">
                Thể loại: <span className="text-blue-600">{genreName || genreSlug}</span>
            </h1>
            {movies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {movies.map((movie) => (
                        <div key={movie._id} className="flex-shrink-0">
                            <MovieCard key={movie._id} movie={movie} />
                        </div>
                    ))}
                </div>
            ) : (
                <p>Không có phim nào thuộc thể loại này.</p>
            )}
        </div>
    );
};

export default GenrePage;
