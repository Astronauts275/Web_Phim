import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getAdminStats, getHotMovies } from '../../services/apiService';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [topMovies, setTopMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = useSelector((state) => state.auth.accessToken);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getAdminStats(token);
        const data = res?.data?.data || res?.data;
        if (data && typeof data === 'object') {
          setStats(data);
        } else {
          setError('Dữ liệu thống kê không hợp lệ');
        }
      } catch (err) {
        setError('Lỗi khi tải thống kê');
      } finally {
        setLoading(false);
      }
    };

    const fetchTopMovies = async () => {
      try {
        const res = await getHotMovies();
        setTopMovies(res?.data?.slice(0, 5) || []);
      } catch (err) {
        console.error('Lỗi khi tải top phim hot:', err);
      }
    };

    if (token) {
      fetchStats();
      fetchTopMovies();
    }
  }, [token]);

  const barChartData = stats
    ? [
        { name: 'Người dùng', value: stats.totalUsers || 0 },
        { name: 'Phim', value: stats.totalMovies || 0 },
        { name: 'Thể loại', value: stats.totalGenres || 0 },
        { name: 'Lượt xem', value: stats.totalViews || 0 },
      ]
    : [];

  const lineChartData = [
    { month: '1/2024', views: 1000 },
    { month: '2/2024', views: 2500 },
    { month: '3/2024', views: 4500 },
    { month: '4/2024', views: 8500 },
    { month: '5/2024', views: 10200 },
  ];

  const cinemas = [
    { name: 'HCinema Aeon Hà Đông', tickets: 9, revenue: 1826000 },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] px-6 py-10 text-white font-sans">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-indigo-100 tracking-wider relative animate-fade-in-up group">
          <span className="inline-block animate-pulse scale-110 group-hover:scale-125 transition duration-300">
            <span className="glow-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_#fff]">
              Trang quản trị phim 
            </span>
          </span>
        </h1>

        {loading ? (
          <p className="text-center text-indigo-200">Đang tải dữ liệu thống kê...</p>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <StatBox label="Tổng người dùng" value={stats.totalUsers ?? 0} icon="👨‍🚀" color="from-cyan-500 to-blue-500" border="cyan-400" />
              <StatBox label="Tổng số phim" value={stats.totalMovies ?? 0} icon="🎥" color="from-emerald-500 to-green-500" border="green-400" />
              <StatBox label="Tổng số thể loại" value={stats.totalGenres ?? 0} icon="🛰️" color="from-violet-500 to-purple-500" border="purple-400" />
              <StatBox label="Tổng lượt xem" value={stats.totalViews ?? 0} icon="🌠" color="from-pink-500 to-rose-500" border="pink-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="bg-[#1e1b3a] p-6 rounded-xl shadow-lg border border-indigo-700/40">
                <h2 className="text-xl font-semibold mb-4 text-indigo-300">📊 Thống kê tổng quan</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                    <XAxis dataKey="name" stroke="#e0e7ff" />
                    <YAxis stroke="#e0e7ff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#6366f1' }} labelStyle={{ color: '#f9fafb' }} itemStyle={{ color: '#e5e7eb' }} />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-[#1e1b3a] p-6 rounded-xl shadow-lg border border-indigo-700/40">
                <h2 className="text-xl font-semibold mb-4 text-indigo-300">📈 Lượt xem theo tháng</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={lineChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                    <XAxis dataKey="month" stroke="#e0e7ff" />
                    <YAxis stroke="#e0e7ff" />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#6366f1' }} labelStyle={{ color: '#f9fafb' }} itemStyle={{ color: '#e5e7eb' }} />
                    <Line type="monotone" dataKey="views" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
              <div className="bg-[#1e1b3a] p-5 rounded-xl shadow-md border border-indigo-700/40">
                <h2 className="text-lg font-semibold mb-3 text-indigo-200">🔥 Top 5 phim hot</h2>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-indigo-500/30 text-indigo-300">
                      <th className="py-2">Tên phim</th>
                      <th>Lượt xem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topMovies.map((movie, i) => (
                      <tr key={i} className="border-b border-white/10">
                        <td className="py-2 text-blue-300 hover:underline cursor-pointer">{movie.title}</td>
                        <td>{movie.views.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-[#1e1b3a] p-5 rounded-xl shadow-md border border-indigo-700/40">
                <h2 className="text-lg font-semibold mb-3 text-indigo-200">🏢 Doanh thu theo rạp</h2>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-indigo-500/30 text-indigo-300">
                      <th className="py-2">Rạp chiếu</th>
                      <th>Vé</th>
                      <th>Doanh thu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cinemas.map((c, i) => (
                      <tr key={i} className="border-b border-white/10">
                        <td className="py-2 text-blue-300 hover:underline cursor-pointer">{c.name}</td>
                        <td>{c.tickets}</td>
                        <td>{c.revenue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const StatBox = ({ label, value, icon, color, border }) => (
  <div
    className={`relative flex items-center p-5 rounded-2xl shadow-xl bg-gradient-to-r ${color} border-l-4 border-${border}
                transition duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden`}
  >
    <div className="absolute top-[-10px] right-[-10px] w-8 h-8 bg-white/30 rounded-full animate-ping z-0" />
    <div className="relative z-10 text-4xl mr-4 drop-shadow-lg">{icon}</div>
    <div className="relative z-10">
      <div className="text-sm text-white/90 font-medium">{label}</div>
      <div className="text-3xl font-bold text-white mt-1 drop-shadow-sm">{value}</div>
    </div>
  </div>
);

export default AdminDashboardPage;
