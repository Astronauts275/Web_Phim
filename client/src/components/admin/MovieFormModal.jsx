import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getAllGenresApi, getAdminCountries } from '../../services/apiService';
import EpisodeInputList from './EpisodeInputList';

const generateSlug = (name) => {
    if (!name) return '';
    return name
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
};

const defaultSingleMovieEpisodes = [
    { server_name: 'Full HD', server_data: [{ name: 'Full Movie', slug: 'full', video_url: '' }] },
];

const MovieFormModal = ({ movieToEdit, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        origin_name: '',
        content: '',
        thumb_url: '',
        poster_url: '',
        trailer_url: '',
        year: new Date().getFullYear(),
        country: '',
        type: 'single',
        status: 'published',
        slug: '',
        genres: [],
        episodes: defaultSingleMovieEpisodes,
        isRecommended: false,
        isOnBanner: false, // Thêm state cho banner
    });

    const [allGenres, setAllGenres] = useState([]);
    const [allCountries, setAllCountries] = useState([]);
    const { accessToken } = useSelector((state) => state.auth);

    useEffect(() => {
        const fetchDropdownData = async () => {
            if (accessToken) {
                try {
                    const [genresRes, countriesRes] = await Promise.all([
                        getAllGenresApi(accessToken),
                        getAdminCountries(accessToken),
                    ]);
                    setAllGenres(genresRes.data.data);
                    setAllCountries(countriesRes.data.data);
                } catch (error) {
                    console.error('Không thể tải dữ liệu cho form:', error);
                }
            }
        };
        fetchDropdownData();
    }, [accessToken]);

    useEffect(() => {
        if (movieToEdit) {
            const genreIds = movieToEdit.genres.map((g) => (typeof g === 'object' ? g._id : g));
            let initialEpisodes = movieToEdit.episodes;
            if (movieToEdit.type === 'single' && (!initialEpisodes || initialEpisodes.length === 0)) {
                initialEpisodes = defaultSingleMovieEpisodes;
            }
            setFormData({
                ...movieToEdit,
                genres: genreIds,
                episodes: initialEpisodes,
                country: typeof movieToEdit.country === 'object' ? movieToEdit.country._id : movieToEdit.country,
                isRecommended: movieToEdit.isRecommended || false,
                isOnBanner: movieToEdit.isOnBanner || false,
            });
        }
    }, [movieToEdit]);

    const handleChange = (e) => {
        const { name, value, type, checked, options } = e.target;
        if (name === 'genres') {
            const selectedGenres = Array.from(options)
                .filter((o) => o.selected)
                .map((o) => o.value);
            setFormData((prev) => ({ ...prev, genres: selectedGenres }));
        } else {
            setFormData((prev) => {
                const newValue = type === 'checkbox' ? checked : value;
                const newData = { ...prev, [name]: newValue };
                if (name === 'name') newData.slug = generateSlug(value);
                if (name === 'type') {
                    newData.episodes = value === 'single' ? defaultSingleMovieEpisodes : [];
                }
                return newData;
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    const inputClass =
        'mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto text-gray-900">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {movieToEdit ? 'Chỉnh sửa Phim' : 'Thêm Phim mới'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <fieldset className="border p-4 rounded-md">
                        <legend className="px-2 font-semibold">Thông tin cơ bản</legend>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Tên Phim</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Tên Gốc</label>
                                <input
                                    type="text"
                                    name="origin_name"
                                    value={formData.origin_name}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Slug</label>
                                <input
                                    type="text"
                                    name="slug"
                                    value={formData.slug}
                                    className={`${inputClass} bg-gray-100`}
                                    readOnly
                                />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset className="border p-4 rounded-md">
                        <legend className="px-2 font-semibold">Nội dung & Media</legend>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mô tả</label>
                                <textarea
                                    name="content"
                                    value={formData.content}
                                    onChange={handleChange}
                                    rows="5"
                                    className={inputClass}
                                ></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Link Ảnh Nhỏ (Thumbnail)
                                    </label>
                                    <input
                                        type="text"
                                        name="thumb_url"
                                        value={formData.thumb_url}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">
                                        Link Ảnh Lớn (Poster)
                                    </label>
                                    <input
                                        type="text"
                                        name="poster_url"
                                        value={formData.poster_url}
                                        onChange={handleChange}
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    Link Trailer (YouTube)
                                </label>
                                <input
                                    type="text"
                                    name="trailer_url"
                                    value={formData.trailer_url}
                                    onChange={handleChange}
                                    className={inputClass}
                                    placeholder="Dán link video YouTube vào đây"
                                />
                            </div>
                        </div>
                    </fieldset>

                    <fieldset className="border p-4 rounded-md">
                        <legend className="px-2 font-semibold">Phân loại</legend>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Năm</label>
                                <input
                                    type="number"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Quốc gia</label>
                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                >
                                    <option value="">-- Chọn quốc gia --</option>
                                    {allCountries.map((c) => (
                                        <option key={c._id} value={c._id}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700">
                                Thể loại (Giữ Ctrl/Cmd để chọn nhiều)
                            </label>
                            <select
                                name="genres"
                                multiple={true}
                                value={formData.genres}
                                onChange={handleChange}
                                className={`${inputClass} h-32`}
                            >
                                {allGenres.map((g) => (
                                    <option key={g._id} value={g._id}>
                                        {g.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </fieldset>

                    <fieldset className="border p-4 rounded-md">
                        <legend className="px-2 font-semibold">Dữ liệu Phim & Tập phim</legend>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">Loại phim</label>
                            <select name="type" value={formData.type} onChange={handleChange} className={inputClass}>
                                <option value="single">Phim lẻ</option>
                                <option value="series">Phim bộ</option>
                            </select>
                        </div>
                        <EpisodeInputList
                            episodes={formData.episodes}
                            setEpisodes={(newEpisodes) => setFormData((prev) => ({ ...prev, episodes: newEpisodes }))}
                            isSingleMovie={formData.type === 'single'}
                        />
                    </fieldset>

                    <fieldset className="border p-4 rounded-md">
                        <legend className="px-2 font-semibold">Cài đặt thêm</legend>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className={inputClass}
                                >
                                    <option value="published">Công khai</option>
                                    <option value="draft">Bản nháp</option>
                                </select>
                            </div>
                            <div className="flex items-center pt-6">
                                <input
                                    id="isRecommended"
                                    name="isRecommended"
                                    type="checkbox"
                                    checked={formData.isRecommended}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                                />
                                <label htmlFor="isRecommended" className="ml-2 block text-sm font-medium text-gray-700">
                                    Phim Đề xuất?
                                </label>
                            </div>
                            <div className="flex items-center pt-6">
                                <input
                                    id="isOnBanner"
                                    name="isOnBanner"
                                    type="checkbox"
                                    checked={formData.isOnBanner}
                                    onChange={handleChange}
                                    className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                                />
                                <label htmlFor="isOnBanner" className="ml-2 block text-sm font-medium text-gray-700">
                                    Hiển thị Banner?
                                </label>
                            </div>
                        </div>
                    </fieldset>

                    <div className="flex justify-end gap-4 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-semibold"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-semibold"
                        >
                            Lưu lại
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MovieFormModal;
