import React, { useState, useEffect, forwardRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../redux/slices/authSlice';
import { FaSearch, FaUser, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { getPublicGenres } from '../../services/apiService';

const Header = forwardRef((props, ref) => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // States for UI
    const [searchQuery, setSearchQuery] = useState('');
    const [genres, setGenres] = useState([]);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isGenreMenuOpen, setIsGenreMenuOpen] = useState(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

    // Fetch genres on component mount
    useEffect(() => {
        getPublicGenres()
            .then((res) => setGenres(res.data.data || []))
            .catch((err) => console.error('Lỗi tải thể loại cho header:', err));
    }, []);

    // Handle header background on scroll
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on page navigation
    useEffect(() => {
        if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false);
        }
    }, [location]);

    // Handlers
    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/tim-kiem?q=${searchQuery}`);
            setSearchQuery('');
            setIsMobileSearchOpen(false);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <>
            <header
                ref={ref}
                className={`fixed top-0 left-0 w-full z-30 px-4 sm:px-6 transition-colors duration-300 text-white ${
                    isScrolled || isMobileMenuOpen
                        ? 'bg-black shadow-lg'
                        : 'bg-gradient-to-b from-black/80 to-transparent'
                }`}
            >
                <div className="container mx-auto flex items-center justify-between h-16">
                    {/* --- LEFT SIDE --- */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-2xl p-2 -ml-2">
                            <FaBars />
                        </button>
                        <Link to="/" className="text-2xl font-extrabold text-green-400 tracking-wide">
                            PHIMHAY
                        </Link>
                        <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
                            <NavLink
                                to="/phim-le"
                                className={({ isActive }) => (isActive ? 'text-green-400' : 'hover:text-green-300')}
                            >
                                Phim Lẻ
                            </NavLink>
                            <NavLink
                                to="/phim-bo"
                                className={({ isActive }) => (isActive ? 'text-green-400' : 'hover:text-green-300')}
                            >
                                Phim Bộ
                            </NavLink>
                        </nav>
                    </div>

                    {/* --- RIGHT SIDE --- */}
                    <div className="flex items-center gap-2 md:gap-4">
                        <form onSubmit={handleSearchSubmit} className="hidden sm:flex items-center">
                            <input
                                type="text"
                                placeholder="Tìm kiếm..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-32 md:w-64 px-4 py-1.5 bg-white/10 rounded-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
                            />
                        </form>
                        <button
                            onClick={() => setIsMobileSearchOpen(true)}
                            className="p-2 sm:hidden hover:text-green-400 text-lg"
                        >
                            <FaSearch />
                        </button>

                        {/* --- USER AUTH SECTION --- */}
                        <div className="relative group">
                            {isAuthenticated && user ? (
                                <Link
                                    to="/profile"
                                    className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-700/50"
                                >
                                    <img
                                        src={
                                            user.avatar ||
                                            `https://ui-avatars.com/api/?name=${user.username}&background=2a2a32&color=fff&size=32`
                                        }
                                        alt="avatar"
                                        className="w-7 h-7 rounded-full object-cover"
                                    />
                                    <span className="hidden md:inline text-sm font-medium">{user.username}</span>
                                </Link>
                            ) : (
                                <div className="flex items-center space-x-2 md:space-x-4">
                                    <Link to="/login" className="hover:text-green-300 text-sm font-medium">
                                        Đăng nhập
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="bg-green-500 px-3 py-1.5 rounded-full hover:bg-green-600 text-xs font-bold transition-colors"
                                    >
                                        Đăng ký
                                    </Link>
                                </div>
                            )}
                            {isAuthenticated && user && (
                                <div className="absolute right-0 top-full mt-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 bg-white text-black rounded-lg shadow-xl p-2 z-50 w-48">
                                    <Link
                                        to="/profile"
                                        className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm rounded"
                                    >
                                        Tài khoản
                                    </Link>
                                    {user.role === 'admin' && (
                                        <Link
                                            to="/admin"
                                            className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm rounded"
                                        >
                                            Trang Admin
                                        </Link>
                                    )}
                                    <div className="border-t my-1 border-gray-200"></div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-100 text-sm rounded"
                                    >
                                        Đăng xuất
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* --- MOBILE OVERLAYS --- */}
            {isMobileSearchOpen && (
                <div className="md:hidden fixed inset-0 bg-black/90 z-50 flex justify-center items-start pt-20 px-4">
                    <button
                        onClick={() => setIsMobileSearchOpen(false)}
                        className="absolute top-5 right-5 text-white text-3xl"
                    >
                        <FaTimes />
                    </button>
                    <form onSubmit={handleSearchSubmit} className="w-full">
                        <input
                            type="text"
                            placeholder="Tìm kiếm phim..."
                            autoFocus
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-5 py-3 bg-gray-700 text-white rounded-full text-lg focus:outline-none"
                        />
                    </form>
                </div>
            )}

            <div
                className={`md:hidden fixed top-0 left-0 w-4/5 max-w-sm h-full bg-black shadow-2xl z-50 p-6 transition-transform duration-300 ease-in-out ${
                    isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="absolute top-5 right-5 text-gray-400 text-2xl"
                >
                    <FaTimes />
                </button>
                <nav className="flex flex-col h-full">
                    <div className="flex-grow text-lg space-y-4 mt-10">
                        <NavLink
                            to="/phim-le"
                            className={({ isActive }) =>
                                `block ${isActive ? 'text-green-400 font-bold' : 'text-white'}`
                            }
                        >
                            Phim Lẻ
                        </NavLink>
                        <NavLink
                            to="/phim-bo"
                            className={({ isActive }) =>
                                `block ${isActive ? 'text-green-400 font-bold' : 'text-white'}`
                            }
                        >
                            Phim Bộ
                        </NavLink>
                        <div>
                            <button
                                onClick={() => setIsGenreMenuOpen(!isGenreMenuOpen)}
                                className="w-full flex justify-between items-center text-gray-400 text-sm font-bold mt-4 uppercase"
                            >
                                <span>Thể Loại</span>
                                <FaChevronDown
                                    className={`transition-transform duration-200 ${
                                        isGenreMenuOpen ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {isGenreMenuOpen && (
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 pl-2 border-l-2 border-gray-700 text-base">
                                    {genres.map((g) => (
                                        <NavLink
                                            key={g._id}
                                            to={`/the-loai/${g.slug}`}
                                            className={({ isActive }) =>
                                                isActive ? 'text-green-400' : 'text-gray-300 hover:text-green-400'
                                            }
                                        >
                                            {g.name}
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex-shrink-0 border-t border-gray-700 pt-6 text-base space-y-4">
                        {/* Logic hiển thị cho mobile */}
                        {isAuthenticated && user ? (
                            <>
                                <Link to="/profile" className="flex items-center gap-3">
                                    <FaUser />
                                    <span>Tài khoản của tôi</span>
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-3 text-yellow-400">
                                        <span>Trang Admin</span>
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left flex items-center gap-3 text-red-500"
                                >
                                    <span>Đăng xuất</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="flex items-center gap-3">
                                    Đăng nhập
                                </Link>
                                <Link to="/register" className="flex items-center gap-3">
                                    Đăng ký
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
            {isMobileMenuOpen && (
                <div
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="md:hidden fixed inset-0 bg-black/60 z-40"
                ></div>
            )}
        </>
    );
});

export default Header;
