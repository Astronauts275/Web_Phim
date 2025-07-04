// client/src/pages/admin/AdminCountriesPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAdminCountries, deleteCountryApi, createCountryApi, updateCountryApi } from '../../services/apiService'; // Chúng ta sẽ thêm các hàm này ở bước 3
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

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const fetchCountries = useCallback(
        async (search = '') => {
            if (!accessToken) return;
            try {
                setIsLoading(true);
                setError(null);
                const response = await getAdminCountries(accessToken, search);
                setCountries(response.data.data);
                setCurrentPage(1);
            } catch (error) {
                console.error('Lỗi khi tải quốc gia:', error);
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
            } finally {
                setIsLoading(false);
            }
        },
        [accessToken]
    );

    useEffect(() => {
        fetchCountries(submittedSearch);
    }, [fetchCountries, submittedSearch]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setSubmittedSearch(searchTerm);
    };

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
            console.error('Lỗi khi lưu quốc gia:', err);
            alert(err.response?.data?.message || 'Không thể lưu quốc gia.');
        }
    };

    const handleDelete = async (countryId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa quốc gia này không?')) {
            try {
                await deleteCountryApi(countryId, accessToken);
                fetchCountries(submittedSearch);
            } catch (err) {
                console.error('Lỗi khi xóa quốc gia:', err);
                alert('Đã xảy ra lỗi khi xóa quốc gia!');
            }
        }
    };

    const totalPages = Math.ceil(countries.length / itemsPerPage);
    const paginatedCountries = countries.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold text-gray-800">Quản lý Quốc gia ({countries.length})</h1>
                <button
                    onClick={() => handleOpenForm(null)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                    + Thêm Quốc gia mới
                </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Tìm theo tên quốc gia..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Tìm
                </button>
            </form>

            <div className="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Tên Quốc gia
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Slug
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hành động
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedCountries.map((country) => (
                            <tr key={country._id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold text-gray-900">{country.name}</td>
                                <td className="px-6 py-4 text-gray-600">{country.slug}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleOpenForm(country)}
                                        className="font-medium text-blue-600 hover:underline mr-4"
                                    >
                                        Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(country._id)}
                                        className="font-medium text-red-600 hover:underline"
                                    >
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Dãy số phân trang */}
            <div className="flex justify-center mt-4 gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        className={`px-3 py-1 border rounded ${
                            currentPage === index + 1
                                ? 'bg-blue-500 text-white'
                                : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-100'
                        }`}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>

            {isFormOpen && (
                <CountryFormModal countryToEdit={editingCountry} onSave={handleSave} onClose={handleCloseForm} />
            )}
        </div>
    );
};

export default AdminCountriesPage;
