import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/phim/${movie.slug}`}
      className="w-[160px] sm:w-[180px] md:w-[200px] flex-shrink-0"
    >
      <div className="relative rounded-md overflow-hidden shadow-sm border border-transparent transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-green-500">
        <img
          src={movie.thumb_url}
          alt={movie.name}
          className="w-full h-[240px] object-cover transition-transform duration-300 hover:scale-[1.02]"
        />

        {/* Gắn chất lượng */}
        <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
          {movie.quality || 'HD'}
        </span>
      </div>

      <div className="mt-2 px-1">
        <h3 className="text-sm text-white font-medium leading-tight line-clamp-2 hover:text-green-400 transition-colors">
          {movie.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">{movie.year}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
