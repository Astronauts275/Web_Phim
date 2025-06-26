import React from 'react';
import { Link } from 'react-router-dom';

// Component này nhận một prop là 'movie' object
const MovieCard = ({ movie }) => {
    return (
        // Toàn bộ card là một đường link đến trang chi tiết phim
        <Link to={`/phim/${movie.slug}`} className="block group">
            <div className="overflow-hidden rounded-lg shadow-lg bg-white">
                <img
                    src={movie.thumb_url}
                    alt={movie.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="p-4">
                    <h3 className="font-bold text-lg truncate group-hover:text-blue-600">{movie.name}</h3>
                    <p className="text-gray-600 text-sm mt-1">{movie.year}</p>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
