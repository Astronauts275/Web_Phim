import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminCountries, deleteCountryApi, createCountryApi, updateCountryApi } from '../../services/apiService';
import CountryFormModal from '../../components/admin/CountryFormModal';

const AdminCountriesPage = () => {
    const [countries, setCountries] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCountry, setEditingCountry] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');
    const { accessToken } = useSelector((state) => state.auth);

    const fetchCountries = useCallback(
        async (search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                const response = await getAdminCountries(accessToken, search);
                setCountries(response.data.data);
            } catch (error) {
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
                console.error('Error fetching countries:', error);
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchCountries(submittedSearch);
    }, [fetchCountries, submittedSearch]);

    const handleOpenForm = (country = null) => {
        setEditingCountry(country);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingCountry(null);
    };

    const handleSave = async (formData) => {
        try {
            if (editingCountry) {
                await updateCountryApi(editingCountry._id, formData, accessToken);
            } else {
                await createCountryApi(formData, accessToken);
            }
            handleCloseForm();
            fetchCountries(submittedSearch);
        } catch (err) {
            alert(err.response?.data?.message || 'Không thể lưu quốc gia.');
        }
    };

    const handleDelete = async (countryId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa quốc gia này không?')) {
            try {
                await deleteCountryApi(countryId, accessToken);
                fetchCountries(submittedSearch);
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa quốc gia!');
                console.error('Error deleting country:', err);
            }
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Quốc gia ({countries.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-full sm:w-auto"
                >
                    + Thêm Quốc gia mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo tên hoặc slug..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Tìm
                </button>
            </form>

            <div className="space-y-3">
                <div className="hidden md:grid grid-cols-3 gap-4 px-4 py-2 font-bold text-gray-600 bg-gray-50 rounded-lg">
                    <span>Tên Quốc gia</span>
                    <span>Slug</span>
                    <span className="text-right">Hành động</span>
                </div>

                {countries.length > 0 ? (
                    countries.map((country) => (
                        <div
                            key={country._id}
                            className="bg-white rounded-lg shadow-md p-4 grid grid-cols-2 md:grid-cols-3 gap-4 items-center"
                        >
                            <div className="md:hidden col-span-2 space-y-2">
                                <div>
                                    <span className="font-semibold">Tên:</span> {country.name}
                                </div>
                                <div>
                                    <span className="font-semibold">Slug:</span> {country.slug}
                                </div>
                            </div>
                            <span className="hidden md:block font-semibold text-gray-900">{country.name}</span>
                            <span className="hidden md:block text-gray-600">{country.slug}</span>

                            <div className="col-span-2 md:col-span-1 flex justify-end gap-4">
                                <button
                                    onClick={() => handleOpenForm(country)}
                                    className="font-medium text-blue-600 hover:underline"
                                >
                                    Sửa
                                </button>
                                <button
                                    onClick={() => handleDelete(country._id)}
                                    className="font-medium text-red-600 hover:underline"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500">Không tìm thấy quốc gia nào.</p>
                )}
            </div>

            {isFormOpen && (
                <CountryFormModal countryToEdit={editingCountry} onSave={handleSave} onClose={handleCloseForm} />
            )}
        </div>
    );
};

export default AdminCountriesPage;
