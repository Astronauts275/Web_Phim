// client/src/components/common/FilteredMoviesGrid.jsx

import React, { useState, useEffect } from 'react';
import { getPublicMovies, getPublicGenres } from '../../services/apiService';
import MovieCard from './MovieCard';
import Pagination from './Pagination';

const FilteredMoviesGrid = ({ movieType, pageTitle }) => {
    // State cho dữ liệu phim và phân trang
    const [movies, setMovies] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    // --- STATE MỚI CHO BỘ LỌC ---
    const [filters, setFilters] = useState({
        genre: '',
        country: '',
        year: '',
        sort_by: 'createdAt_desc', // Thêm bộ lọc sắp xếp, mặc định là phim mới nhất
    });
    const [genres, setGenres] = useState([]); // State để chứa danh sách thể loại

    // Lấy danh sách thể loại cho ô select khi component được mount
    useEffect(() => {
        const fetchGenresForFilter = async () => {
            try {
                const response = await getPublicGenres();
                setGenres(response.data.data);
            } catch (err) {
                console.error('Không thể tải danh sách thể loại cho bộ lọc:', err);
            }
        };
        fetchGenresForFilter();
    }, []);

    // useEffect chính để lấy dữ liệu phim, sẽ chạy lại khi page hoặc filter thay đổi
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

                // Lọc ra các params rỗng để URL được gọn gàng
                Object.keys(params).forEach((key) => !params[key] && delete params[key]);

                const response = await getPublicMovies(params);
                setMovies(response.data.data || []);
                setPagination(response.data.pagination || null);
            } catch (err) {
                setError('Không thể tải danh sách phim.');
                console.error(`Lỗi khi tải phim (type: ${movieType}):`, err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMovies();
    }, [currentPage, filters, movieType]);

    // Hàm xử lý khi thay đổi bộ lọc
    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters((prevFilters) => ({
            ...prevFilters,
            [name]: value,
        }));
        setCurrentPage(1); // Reset về trang 1 mỗi khi có thay đổi lọc
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    // Dữ liệu tĩnh cho các bộ lọc
    const countries = ['Mỹ', 'Hàn Quốc', 'Nhật Bản', 'Trung Quốc', 'Việt Nam', 'Thái Lan', 'Âu Mỹ'];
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

            {/* --- KHU VỰC BỘ LỌC --- */}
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
                        <option key={c} value={c}>
                            {c}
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

            {/* --- KHU VỰC HIỂN THỊ PHIM --- */}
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
