import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    if (totalPages <= 1) {
        return null; // Không hiển thị nếu chỉ có 1 trang
    }

    return (
        <nav className="flex justify-center mt-8">
            <ul className="inline-flex items-center -space-x-px">
                <li>
                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-2 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
                    >
                        Trước
                    </button>
                </li>

                {pages.map((page) => (
                    <li key={page}>
                        <button
                            onClick={() => onPageChange(page)}
                            className={`px-3 py-2 leading-tight border border-gray-300 ${
                                currentPage === page
                                    ? 'text-blue-600 bg-blue-50 border-blue-300 font-bold'
                                    : 'text-gray-500 bg-white hover:bg-gray-100'
                            }`}
                        >
                            {page}
                        </button>
                    </li>
                ))}

                <li>
                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
                    >
                        Sau
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Pagination;
