import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaHeart, FaPlay, FaStar } from 'react-icons/fa'; // Import thêm FaStar
import { addFavoriteMovieApi, removeFavoriteMovieApi } from '../../services/apiService';
import { updateFavoriteStatus } from '../../redux/slices/authSlice';

const MovieCard = ({ movie }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, isAuthenticated, accessToken } = useSelector((state) => state.auth);

    const isFavorited = user?.favoriteMovies?.includes(movie._id);

    const handleToggleFavorite = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isAuthenticated) {
            alert('Bạn cần đăng nhập để sử dụng tính năng này.');
            navigate('/login');
            return;
        }

        try {
            dispatch(updateFavoriteStatus(movie._id));
            if (isFavorited) {
                await removeFavoriteMovieApi(movie._id, accessToken);
            } else {
                await addFavoriteMovieApi(movie._id, accessToken);
            }
        } catch (error) {
            console.error('Lỗi khi cập nhật danh sách yêu thích:', error);
            dispatch(updateFavoriteStatus(movie._id)); // Đảo ngược lại nếu lỗi
            alert('Đã có lỗi xảy ra. Vui lòng thử lại.');
        }
    };

    return (
        <Link to={`/phim/${movie.slug}`} className="block group cursor-pointer">
            <div
                className="relative rounded-lg overflow-hidden shadow-lg border-2 border-transparent 
                           transition-all duration-300 ease-in-out 
                           hover:shadow-green-500/30 hover:border-green-500 hover:-translate-y-2"
            >
                <img src={movie.thumb_url} alt={movie.name} className="w-full h-64 object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

                <button
                    onClick={handleToggleFavorite}
                    className="absolute top-2 right-2 p-2 rounded-full bg-black/50 text-white
                               hover:scale-110 transition-transform z-10"
                    title={isFavorited ? 'Bỏ thích' : 'Thêm vào yêu thích'}
                >
                    <FaHeart className={`transition-colors ${isFavorited ? 'text-red-500' : 'text-white/70'}`} />
                </button>

                {/* HIỂN THỊ ĐÁNH GIÁ NẾU CÓ */}
                {movie.averageRating > 0 && (
                    <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded-full flex items-center gap-1 text-xs">
                        <FaStar className="text-yellow-400" />
                        <span className="text-white font-bold">{movie.averageRating.toFixed(1)}</span>
                    </div>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-green-500/80 rounded-full flex items-center justify-center">
                        <FaPlay className="text-white text-xl ml-1" />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 p-3 w-full">
                    <h3 className="text-sm text-white font-bold leading-tight line-clamp-2">{movie.name}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{movie.year}</p>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
