// client/src/components/profile/FavoriteList.jsx
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getFavoriteMoviesApi } from '../../services/apiService';
import MovieCard from '../common/MovieCard';

const FavoriteList = () => {
    const { accessToken } = useSelector((state) => state.auth);
    const [favoriteMovies, setFavoriteMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (accessToken) {
            setIsLoading(true);
            getFavoriteMoviesApi(accessToken)
                .then((res) => setFavoriteMovies(res.data.data))
                .catch((err) => console.error('Lỗi khi tải phim yêu thích:', err))
                .finally(() => setIsLoading(false));
        }
    }, [accessToken]);

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium leading-6 text-white">Danh sách phim đã lưu</h3>
                <p className="mt-1 text-sm text-gray-400">Những bộ phim bạn đã thêm vào danh sách yêu thích.</p>
            </div>
            {isLoading ? (
                <p>Đang tải...</p>
            ) : favoriteMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
                    {favoriteMovies.map((movie) => (
                        <MovieCard key={movie._id} movie={movie} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-400">Bạn chưa lưu phim nào.</p>
            )}
        </div>
    );
};

export default FavoriteList;
