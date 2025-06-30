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
        <div className="w-screen min-h-screen overflow-x-hidden bg-black text-white">
            <Router>
                <Routes>
                    {/* === NHÓM 1: AUTH ROUTES (FULL MÀN HÌNH) === */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* === NHÓM 2: ADMIN ROUTES (ĐƯỢC BẢO VỆ) === */}
                    <Route element={<AdminRoute />}>
                        <Route element={<AdminLayout />}>
                            <Route path="/admin" element={<AdminDashboardPage />} />
                            <Route path="/admin/movies" element={<AdminMoviesPage />} />
                            <Route path="/admin/genres" element={<AdminGenresPage />} />
                            <Route path="/admin/users" element={<AdminUsersPage />} />
                        </Route>
                    </Route>

                    {/* === NHÓM 3: PUBLIC ROUTES (MAIN LAYOUT TOÀN MÀN HÌNH) === */}
                    <Route path="/*" element={<MainLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="phim/:slug" element={<MovieDetailPage />} />
                        <Route path="tim-kiem" element={<SearchPage />} />
                        <Route path="*" element={<div className="text-center p-20 text-3xl">404 - Không tìm thấy trang</div>} />
                    </Route>
                </Routes>
            </Router>
        </div>
    );
}

export default App;
