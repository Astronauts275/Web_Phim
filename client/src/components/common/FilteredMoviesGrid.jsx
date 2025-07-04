// client/src/components/common/FilteredMoviesGrid.jsx
import React, { useState, useEffect } from 'react';
import { getPublicMovies, getPublicGenres, getPublicCountries } from '../../services/apiService';
import MovieCard from './MovieCard';
import Pagination from './Pagination';

const FilteredMoviesGrid = ({ movieType, pageTitle }) => {
    const [movies, setMovies] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState({
        genre: '',
        country: '',
        year: '',
        sort_by: 'createdAt_desc',
    });

    const [genres, setGenres] = useState([]);
    const [countries, setCountries] = useState([]);

    // Fetch thể loại
    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const res = await getPublicGenres();
                setGenres(res.data.data || []);
            } catch (err) {
                console.error('Lỗi khi tải thể loại:', err);
            }
        };
        fetchGenres();
    }, []);

    // Fetch quốc gia từ API
    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const res = await getPublicCountries();
                setCountries(res.data.data || []);
            } catch (err) {
                console.error('Lỗi khi tải danh sách quốc gia:', err);
            }
        };
        fetchCountries();
    }, []);

    // Fetch movies theo bộ lọc
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                setIsLoading(true);
                const params = {
                    page: currentPage,
                    limit: 18,
                    type: movieType,
                    ...filters,
                };

                Object.keys(params).forEach((key) => !params[key] && delete params[key]);

                const response = await getPublicMovies(params);
                setMovies(response.data.data || []);
                setPagination(response.data.pagination || null);
            } catch (err) {
                setError('Không thể tải danh sách phim.');
                console.error('Lỗi tải phim:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovies();
    }, [currentPage, filters, movieType]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    const years = Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i);
    const sortOptions = [
        { value: 'createdAt_desc', label: 'Mới cập nhật' },
        { value: 'views_desc', label: 'Xem nhiều nhất' },
        { value: 'year_desc', label: 'Năm sản xuất mới nhất' },
    ];

    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto px-4 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-white border-l-4 border-green-500 pl-4">{pageTitle}</h1>

            {/* --- BỘ LỌC --- */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-[#1a1a1a] rounded-lg">
                <select
                    name="sort_by"
                    value={filters.sort_by}
                    onChange={handleFilterChange}
                    className="bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>

                <select
                    name="genre"
                    value={filters.genre}
                    onChange={handleFilterChange}
                    className="bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <option value="">Tất cả thể loại</option>
                    {genres.map((g) => (
                        <option key={g._id} value={g._id}>
                            {g.name}
                        </option>
                    ))}
                </select>

                <select
                    name="country"
                    value={filters.country}
                    onChange={handleFilterChange}
                    className="bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <option value="">Tất cả quốc gia</option>
                    {countries.map((c) => (
                        <option key={c._id} value={c.name}>
                            {c.name}
                        </option>
                    ))}
                </select>

                <select
                    name="year"
                    value={filters.year}
                    onChange={handleFilterChange}
                    className="bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <option value="">Tất cả năm</option>
                    {years.map((y) => (
                        <option key={y} value={y}>
                            {y}
                        </option>
                    ))}
                </select>
            </div>

            {/* --- DANH SÁCH PHIM --- */}
            {isLoading ? (
                <div className="text-center text-white">Đang tải...</div>
            ) : (
                <>
                    {movies.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
                            {movies.map((movie) => (
                                <MovieCard key={movie._id} movie={movie} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-gray-400 py-10">Không tìm thấy phim nào phù hợp.</div>
                    )}

                    <div className="mt-8 flex justify-center">
                        {pagination && pagination.totalPages > 1 && (
                            <Pagination
                                currentPage={pagination.currentPage}
                                totalPages={pagination.totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default FilteredMoviesGrid;
