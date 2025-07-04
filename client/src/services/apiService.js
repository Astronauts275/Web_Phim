import axios from 'axios';

// Tạo một instance của axios với cấu hình mặc định
const api = axios.create({
    baseURL: 'http://localhost:8080/api', // Base URL của backend
});

// Hàm gọi API đăng ký
export const registerApi = (userData) => api.post('/auth/register', userData);

// Hàm gọi API đăng nhập
export const loginApi = (userData) => api.post('/auth/login', userData);

// Hàm gọi API lấy danh sách phim công khai
export const getPublicMovies = (params) => {
    // Thêm type='series' hoặc 'single' vào params nếu nó được truyền vào
    const queryParams = new URLSearchParams(params);
    return api.get(`/public/movies?${queryParams.toString()}`);
};
// Hàm gọi API lấy chi tiết một phim bằng slug
export const getMovieBySlug = (slug) => api.get(`/public/movies/${slug}`);

// API lấy danh sách phim của admin
export const getAdminMovies = (token, page = 1, search = '') => {
    // Thêm tham số `q` vào URL nếu có từ khóa tìm kiếm
    const searchQuery = search ? `&q=${search}` : '';
    return api.get(`/admin/movies?page=${page}${searchQuery}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
// API xóa một phim
export const deleteMovieApi = (movieId, token) => {
    return api.delete(`/admin/movies/${movieId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

// Hàm lấy chi tiết 1 phim bằng ID (để điền form sửa)
export const getMovieById = (movieId, token) => {
    return api.get(`/admin/movies/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Hàm tạo phim mới
export const createMovieApi = (movieData, token) => {
    return api.post('/admin/movies', movieData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Hàm cập nhật phim
export const updateMovieApi = (movieId, movieData, token) => {
    return api.put(`/admin/movies/${movieId}`, movieData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Hàm lấy tất cả thể loại (để hiển thị trong form)
export const getAllGenresApi = (token) => {
    return api.get('/admin/genres', {
        // Giả sử dùng route admin để lấy
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Hàm tìm kiếm phim
export const searchMoviesApi = (query) => api.get(`/public/search?q=${query}`);

// Lấy danh sách thể loại cho trang Admin
export const getAdminGenres = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/genres${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Tạo thể loại mới
export const createGenreApi = (genreData, token) => {
    return api.post('/admin/genres', genreData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Cập nhật thể loại
export const updateGenreApi = (genreId, genreData, token) => {
    return api.put(`/admin/genres/${genreId}`, genreData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Xóa thể loại
export const deleteGenreApi = (genreId, token) => {
    return api.delete(`/admin/genres/${genreId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// --- API CHO COUNTRY ---
// Lấy danh sách quốc gia cho trang Admin
export const getAdminCountries = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/countries${searchQuery}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Tạo quốc gia mới
export const createCountryApi = (countryData, token) => {
    return api.post('/admin/countries', countryData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Cập nhật quốc gia
export const updateCountryApi = (countryId, countryData, token) => {
    return api.put(`/admin/countries/${countryId}`, countryData, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Xóa quốc gia
export const deleteCountryApi = (countryId, token) => {
    return api.delete(`/admin/countries/${countryId}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
};

// Lấy danh sách user cho trang Admin (có tìm kiếm)
export const getAdminUsers = (token, search = '') => {
    const searchQuery = search ? `?q=${search}` : '';
    return api.get(`/admin/users${searchQuery}`, { headers: { Authorization: `Bearer ${token}` } });
};

// Tạo user mới (Admin)
export const createUserApi = (userData, token) => {
    return api.post('/admin/users', userData, { headers: { Authorization: `Bearer ${token}` } });
};

// Cập nhật user (Admin)
export const updateUserApi = (userId, userData, token) => {
    return api.put(`/admin/users/${userId}`, userData, { headers: { Authorization: `Bearer ${token}` } });
};

// Xóa user (Admin)
export const deleteUserApi = (userId, token) => {
    return api.delete(`/admin/users/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
};

// Hàm lấy danh sách phim theo slug của thể loại
export const getMoviesByGenreSlug = (slug) => {
    return api.get(`/public/genres/${slug}/movies`);
};

export const getRecommendedMovies = () => api.get('/public/movies/recommended');

export const getNewlyUpdatedMovies = () => api.get('/public/movies/newly-updated');

export const getHotMovies = () => api.get('/public/movies/hot');

export const getPublicGenres = () => {
    return api.get('/public/genres');
};

export default api;
// Lấy dữ liệu thống kê cho trang dashboard
export const getAdminStats = (token) => {
    return api.get('/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
    });
};
