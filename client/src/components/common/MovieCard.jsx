import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/phim/${movie.slug}`}
      className="w-[260px] sm:w-[280px] md:w-[300px] lg:w-[320px] group flex-shrink-0"
    >
      <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl bg-[#1e1e1e] transition-all duration-300">
        <img
          src={movie.thumb_url}
          alt={movie.name}
          className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="p-3">
          <h3 className="font-semibold text-base text-white truncate group-hover:text-green-400">
            {movie.name}
          </h3>
          <p className="text-sm text-gray-400 mt-1">{movie.year}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
