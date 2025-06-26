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

export default api;
