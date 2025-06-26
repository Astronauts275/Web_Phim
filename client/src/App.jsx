import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Import các Trang
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailPage from './pages/MovieDetailPage';

function App() {
    return (
        <Router>
            {/* Bao bọc toàn bộ ứng dụng bằng MainLayout */}
            <MainLayout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/phim/:slug" element={<MovieDetailPage />} />
                    {/* Thêm các trang tĩnh như 404, About... nếu cần */}
                </Routes>
            </MainLayout>
        </Router>
    );
}

export default App;
