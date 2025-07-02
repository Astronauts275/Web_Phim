import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMoviesApi } from '../services/apiService';
import MovieCard from '../components/common/MovieCard';

const SearchPage = () => {
    // Hook để đọc query params từ URL
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q'); // Lấy giá trị của 'q'

    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Chỉ tìm kiếm khi có query
        if (query) {
            const performSearch = async () => {
                setIsLoading(true);
                try {
                    const response = await searchMoviesApi(query);
                    setResults(response.data.data);
                } catch (error) {
                    console.error('Lỗi khi tìm kiếm:', error);
                    setResults([]);
                } finally {
                    setIsLoading(false);
                }
            };
            performSearch();
        }
    }, [query]); // useEffect sẽ chạy lại mỗi khi query thay đổi

    return (
        <div className="container mx-auto p-4s">
            <h1 className="text-3xl font-bold mb-6">
                Kết quả tìm kiếm cho: <span className="text-blue-600">"{query}"</span>
            </h1>

            {isLoading ? (
                <div>Đang tìm kiếm...</div>
            ) : results.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {results.map((movie) => (
                        <div key={movie._id} className="flex-shrink-0">
                            <MovieCard key={movie._id} movie={movie} />
                        </div>
                    ))}
                </div>
            ) : (
                <p>Không tìm thấy kết quả nào phù hợp.</p>
            )}
        </div>
    );
};

export default SearchPage;
