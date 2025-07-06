import axios from 'axios';

// Tạo một instance của axios với cấu hình mặc định
const api = axios.create({
    // baseURL: 'https://phimhay-api.onrender.com/api',
    baseURL: 'http://localhost:8080/api', // Base URL của backend
});

// --- AUTH ---
export const registerApi = (userData) => api.post('/auth/register', userData);
export const loginApi = (userData) => api.post('/auth/login', userData);

// --- MOVIES ---
export const getPublicMovies = (params) => {
    const queryParams = new URLSearchParams(params);
    return api.get(`/public/movies?${queryParams.toString()}`);
};

export const getMovieBySlug = (slug) => api.get(`/public/movies/${slug}`);

export const getAdminMovies = (token, page = 1, search = '') => {
    const searchQuery = search ? `&q=${search}` : '';
    return api.get(`/admin/movies?page=${page}${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const deleteMovieApi = (movieId, token) => {
    return api.delete(`/admin/movies/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const getMovieById = (movieId, token) => {
    return api.get(`/admin/movies/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const createMovieApi = (movieData, token) => {
    return api.post('/admin/movies', movieData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const updateMovieApi = (movieId, movieData, token) => {
    return api.put(`/admin/movies/${movieId}`, movieData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const getMoviesByGenreSlug = (slug) => {
    return api.get(`/public/genres/${slug}/movies`);
};

export const getRecommendedMovies = () => api.get('/public/movies/recommended');
export const getNewlyUpdatedMovies = () => api.get('/public/movies/newly-updated');
export const getHotMovies = () => api.get('/public/movies/hot');
export const getBannerMovies = () => api.get('/public/movies/banner');
// ✅ Hàm lọc phim (type + country)
export const getFilteredMovies = ({ type, country }) => {
    const params = {};
    if (type) params.type = type;
    if (country) params.country = country;
    return api.get('/public/movies/filter', { params });
};

// --- GENRES ---
export const getPublicGenres = () => api.get('/public/genres');

export const getAllGenresApi = (token) => {
    return api.get('/admin/genres', {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const getAdminGenres = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/genres${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const createGenreApi = (genreData, token) => {
    return api.post('/admin/genres', genreData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const updateGenreApi = (genreId, genreData, token) => {
    return api.put(`/admin/genres/${genreId}`, genreData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const deleteGenreApi = (genreId, token) => {
    return api.delete(`/admin/genres/${genreId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- COUNTRIES ---
export const getAdminCountries = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/countries${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const createCountryApi = (countryData, token) => {
    return api.post('/admin/countries', countryData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const updateCountryApi = (countryId, countryData, token) => {
    return api.put(`/admin/countries/${countryId}`, countryData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const deleteCountryApi = (countryId, token) => {
    return api.delete(`/admin/countries/${countryId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- USERS ---
export const getAdminUsers = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/users${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const createUserApi = (userData, token) => {
    return api.post('/admin/users', userData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const updateUserApi = (userId, userData, token) => {
    return api.put(`/admin/users/${userId}`, userData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const deleteUserApi = (userId, token) => {
    return api.delete(`/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Người dùng tự cập nhật profile (vd: avatar)
export const updateMyProfileApi = (profileData, token) => {
    return api.put('/profile/me', profileData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Người dùng tự đổi mật khẩu
export const changeMyPasswordApi = (passwordData, token) => {
    return api.put('/profile/me/change-password', passwordData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const getMeApi = (token) => {
    return api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- TÌM KIẾM + THỐNG KÊ ---
export const searchMoviesApi = (query) => api.get(`/public/search?q=${query}`);

export const getAdminStats = (token) => {
    return api.get('/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- PUBLIC ---
export const getPublicCountries = () => api.get('/public/countries');

// --- FAVORITE MOVIES ---
export const getFavoriteMoviesApi = (token) => {
    return api.get('/profile/me/favorites', {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const addFavoriteMovieApi = (movieId, token) => {
    return api.post(`/profile/me/favorites/${movieId}`, null, {
        // POST không cần body
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const removeFavoriteMovieApi = (movieId, token) => {
    return api.delete(`/profile/me/favorites/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- COMMENTS ---
export const getCommentsByMovieApi = (movieId) => {
    return api.get(`/comments/movie/${movieId}`);
};

export const createCommentApi = (movieId, commentData, token) => {
    return api.post(`/comments/movie/${movieId}`, commentData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// export const rateMovieApi = (movieId, rating, token) => {
//     return api.post(
//         `/public/movies/${movieId}/rate`,
//         { rating },
//         {
//             headers: { Authorization: `Bearer ${token}` },
//         }
//     );
// };

// --- ADMIN COMMENTS ---
export const getAllCommentsForAdminApi = (token) => {
    return api.get('/comments/admin', {
        headers: { Authorization: `Bearer ${token}` },
    });
};

export const deleteCommentApi = (commentId, token) => {
    return api.delete(`/comments/admin/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};
// --- Mặc định export ---
export default api;
