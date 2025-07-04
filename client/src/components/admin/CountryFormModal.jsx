// client/src/components/admin/CountryFormModal.jsx

import React, { useState, useEffect } from 'react';

const CountryFormModal = ({ countryToEdit, onSave, onClose }) => {
    const [name, setName] = useState('');

    useEffect(() => {
        if (countryToEdit) {
            setName(countryToEdit.name);
        } else {
            setName(''); // Reset form khi thêm mới
        }
    }, [countryToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name) {
            alert('Tên quốc gia không được để trống.');
            return;
        }
        onSave({ name });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-2xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {countryToEdit ? 'Chỉnh sửa Quốc gia' : 'Thêm Quốc gia mới'}
                </h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tên Quốc gia</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                    </div>
                    <div className="flex justify-end gap-4 mt-8">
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

export default CountryFormModal;
