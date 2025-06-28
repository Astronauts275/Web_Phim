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
export const getPublicMovies = (page = 1, limit = 20) => api.get(`/public/movies?page=${page}&limit=${limit}`);

// Hàm gọi API lấy chi tiết một phim bằng slug
export const getMovieBySlug = (slug) => api.get(`/public/movies/${slug}`);

// API lấy danh sách phim của admin
export const getAdminMovies = (token, page = 1) => {
    return api.get(`/admin/movies?page=${page}`, {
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

export default api;
