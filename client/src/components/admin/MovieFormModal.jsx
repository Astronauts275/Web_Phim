import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getAllGenresApi } from '../../services/apiService';
import EpisodeInputList from './EpisodeInputList';

// Hàm generateSlug giữ nguyên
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

const MovieFormModal = ({ movieToEdit, onSave, onClose }) => {
    // SỬA LẠI STATE BAN ĐẦU ĐỂ CÓ ĐỦ CÁC TRƯỜNG
    const [formData, setFormData] = useState({
        name: '',
        origin_name: '',
        content: '',
        thumb_url: '',
        poster_url: '',
        trailer_url: '', // Thêm trailer_url
        year: new Date().getFullYear(),
        country: '',
        type: 'single',
        status: 'published',
        slug: '',
        genres: [],
        episodes: [],
        isRecommended: false,
    });

    const [allGenres, setAllGenres] = useState([]);
    const { accessToken } = useSelector((state) => state.auth);

    // useEffect để lấy genres giữ nguyên
    useEffect(() => {
        const fetchGenres = async () => {
            if (accessToken) {
                try {
                    const response = await getAllGenresApi(accessToken);
                    setAllGenres(response.data.data);
                } catch (error) {
                    console.error('Không thể tải danh sách thể loại:', error);
                }
            }
        };
        fetchGenres();
    }, [accessToken]);

    // SỬA LẠI USEEFFECT KHI SỬA PHIM
    useEffect(() => {
        if (movieToEdit) {
            const genreIds = movieToEdit.genres.map((g) => (typeof g === 'object' ? g._id : g));
            setFormData({
                ...movieToEdit,
                genres: genreIds,
                episodes: movieToEdit.episodes || [],
                trailer_url: movieToEdit.trailer_url || '', // Đảm bảo có giá trị
                isRecommended: movieToEdit.isRecommended || false, // Đảm bảo có giá trị
            });
        }
    }, [movieToEdit]);

    // SỬA LẠI HÀM HANDLECHANGE ĐỂ NHẬN ĐỦ CÁC LOẠI INPUT
    const handleChange = (e) => {
        const { name, value, type, checked, options } = e.target;

        if (name === 'genres') {
            const selectedGenres = Array.from(options)
                .filter((option) => option.selected)
                .map((option) => option.value);
            setFormData((prev) => ({ ...prev, genres: selectedGenres }));
        } else {
            setFormData((prev) => {
                const newValue = type === 'checkbox' ? checked : value;
                const newData = { ...prev, [name]: newValue };
                if (name === 'name') {
                    newData.slug = generateSlug(value);
                }
                return newData;
            });
        }
    };

    // Hàm handleSubmit giữ nguyên
    const handleSubmit = (e) => {
        e.preventDefault();
        // Xóa console.log cũ đi
        const dataToSave = formData.type === 'single' ? { ...formData, episodes: [] } : formData;
        onSave(dataToSave);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto text-gray-900">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {movieToEdit ? 'Chỉnh sửa Phim' : 'Thêm Phim mới'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Hàng 1: Tên phim, Tên gốc */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tên Phim</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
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
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                required
                            />
                        </div>
                    </div>

                    {/* Slug */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Slug</label>
                        <input
                            type="text"
                            name="slug"
                            value={formData.slug}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100"
                            readOnly
                        />
                    </div>

                    {/* Mô tả */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mô tả</label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            rows="5"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                        ></textarea>
                    </div>

                    {/* Hàng 3: Ảnh thumb, Ảnh poster */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Link Ảnh Nhỏ (Thumbnail)</label>
                            <input
                                type="text"
                                name="thumb_url"
                                value={formData.thumb_url}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Link Ảnh Lớn (Poster)</label>
                            <input
                                type="text"
                                name="poster_url"
                                value={formData.poster_url}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Link Trailer */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Link Trailer (YouTube)</label>
                        <input
                            type="text"
                            name="trailer_url"
                            value={formData.trailer_url}
                            onChange={handleChange}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            placeholder="Dán link chia sẻ của YouTube vào đây"
                        />
                    </div>

                    {/* Hàng 4: Năm, Quốc gia, Loại, Trạng thái, Đề xuất */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Năm</label>
                            <input
                                type="number"
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Quốc gia</label>
                            <input
                                type="text"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Loại phim</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            >
                                <option value="single">Phim lẻ</option>
                                <option value="series">Phim bộ</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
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
                                Đề xuất?
                            </label>
                        </div>
                    </div>

                    {/* Danh sách tập phim */}
                    {formData.type === 'series' && (
                        <EpisodeInputList
                            episodes={formData.episodes}
                            setEpisodes={(newEpisodes) => setFormData({ ...formData, episodes: newEpisodes })}
                        />
                    )}

                    {/* Chọn thể loại */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Thể loại (Giữ Ctrl/Cmd để chọn nhiều)
                        </label>
                        <select
                            name="genres"
                            multiple={true}
                            value={formData.genres}
                            onChange={handleChange}
                            className="mt-1 block w-full h-32 border-gray-300 rounded-md shadow-sm"
                        >
                            {allGenres.map((genre) => (
                                <option key={genre._id} value={genre._id}>
                                    {genre.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Nút bấm */}
                    <div className="flex justify-end gap-4 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                        >
                            Hủy
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                            Lưu lại
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MovieFormModal;
