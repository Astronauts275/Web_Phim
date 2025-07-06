import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useEffect } from 'react'; // Thêm useEffect
import { useDispatch, useSelector } from 'react-redux'; // Thêm useDispatch, useSelector
import { fetchUserByToken } from './redux/slices/authSlice';

// --- Layouts ---
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import HomeLayout from './layouts/HomeLayout';

// --- Các Trang ---
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailPage from './pages/MovieDetailPage';
import WatchPage from './pages/WatchPage';
import SearchPage from './pages/SearchPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminMoviesPage from './pages/admin/AdminMoviesPage';
import AdminGenresPage from './pages/admin/AdminGenresPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import GenrePage from './pages/GenrePage';
import NotFoundPage from './pages/NotFoundPage';
import SeriesMoviesPage from './pages/SeriesMoviesPage';
import SingleMoviesPage from './pages/SingleMoviesPage';
import AdminCountriesPage from './pages/admin/AdminCountriesPage';
import ProfilePage from './pages/ProfilePage';
import AdminCommentsPage from './pages/admin/AdminCommentsPage';

// --- Component Bảo vệ ---
import AdminRoute from './components/common/AdminRoute';

function App() {
    const dispatch = useDispatch();
    const { accessToken } = useSelector((state) => state.auth);
    useEffect(() => {
        // Nếu có accessToken trong state (lấy từ localStorage),
        // thì gọi API để lấy thông tin chi tiết của user
        if (accessToken) {
            dispatch(fetchUserByToken());
        }
    }, [accessToken, dispatch]);
    return (
        <Router>
            <Routes>
                {/* === NHÓM 1: AUTH ROUTES (DÙNG AUTH LAYOUT) === */}

                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* === NHÓM 2: ADMIN ROUTES === */}
                <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboardPage />} />
                        <Route path="movies" element={<AdminMoviesPage />} />
                        <Route path="genres" element={<AdminGenresPage />} />
                        <Route path="users" element={<AdminUsersPage />} />
                        <Route path="countries" element={<AdminCountriesPage />} />
                        <Route path="comments" element={<AdminCommentsPage />} />
                    </Route>
                </Route>

                {/* === NHÓM 3: TRANG CHỦ (DÙNG HOME LAYOUT) === */}
                {/* Route này chỉ xử lý duy nhất trang chủ */}
                <Route path="/" element={<HomeLayout />}>
                    <Route index element={<HomePage />} />
                </Route>

                {/* === NHÓM 4: CÁC TRANG PUBLIC CÒN LẠI (DÙNG MAIN LAYOUT) === */}
                {/* Route này xử lý tất cả các trang public khác */}
                <Route element={<MainLayout />}>
                    <Route path="/phim/:slug" element={<MovieDetailPage />} />
                    <Route path="/xem-phim/:movieSlug/:episodeSlug" element={<WatchPage />} />
                    <Route path="/tim-kiem" element={<SearchPage />} />
                    <Route path="/the-loai/:genreSlug" element={<GenrePage />} />
                    <Route path="/phim-bo" element={<SeriesMoviesPage />} />
                    <Route path="/phim-le" element={<SingleMoviesPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                </Route>

                {/* Route bắt lỗi 404 cuối cùng */}
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Router>
    );
}

export default App;
