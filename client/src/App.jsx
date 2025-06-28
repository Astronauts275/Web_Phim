import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Layouts ---
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// --- Các Trang ---
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailPage from './pages/MovieDetailPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminMoviesPage from './pages/admin/AdminMoviesPage';
import SearchPage from './pages/SearchPage';
import AdminGenresPage from './pages/admin/AdminGenresPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
// --- Component Bảo vệ ---
import AdminRoute from './components/common/AdminRoute';

function App() {
    return (
        <Router>
            {/* Chỉ có MỘT component <Routes> duy nhất ở đây */}
            <Routes>
                {/* === NHÓM 1: AUTH ROUTES (FULL MÀN HÌNH) === */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* === NHÓM 2: ADMIN ROUTES (ĐƯỢC BẢO VỆ) === */}
                {/* Route cha này sẽ kiểm tra quyền trước tiên */}
                <Route element={<AdminRoute />}>
                    {/* Nếu qua được cổng bảo vệ, AdminLayout sẽ được hiển thị */}
                    <Route element={<AdminLayout />}>
                        {/* Các trang con của Admin sẽ được render vào Outlet của AdminLayout */}
                        <Route path="/admin" element={<AdminDashboardPage />} />
                        <Route path="/admin/movies" element={<AdminMoviesPage />} />
                        <Route path="/admin/genres" element={<AdminGenresPage />} />
                        <Route path="/admin/users" element={<AdminUsersPage />} />
                        {/* Ví dụ: <Route path="/admin/movies" element={<AdminMoviesPage />} /> */}
                    </Route>
                </Route>

                {/* === NHÓM 3: PUBLIC & USER ROUTES (DÙNG MAIN LAYOUT) === */}
                {/* Route cha này hiển thị MainLayout */}
                <Route path="/*" element={<MainLayout />}>
                    {/* Các route con này sẽ được render vào Outlet của MainLayout */}
                    <Route path="" element={<HomePage />} />
                    <Route path="phim/:slug" element={<MovieDetailPage />} />
                    <Route path="tim-kiem" element={<SearchPage />} />
                    {/* Ví dụ: <Route path="profile" element={<ProfilePage />} /> */}
                    {/* Route mặc định nếu không khớp route nào khác */}
                    <Route path="*" element={<div>404 Not Found</div>} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
