import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAllCommentsForAdminApi, deleteCommentApi } from '../../services/apiService';
import { FaStar } from 'react-icons/fa';

const AdminCommentsPage = () => {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const { accessToken } = useSelector((state) => state.auth);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchComments = useCallback(async () => {
        if (!accessToken) return;
        try {
            setIsLoading(true);
            const response = await getAllCommentsForAdminApi(accessToken);
            setComments(response.data.data);
        } catch (error) {
            setError('Đã xảy ra lỗi khi tải dữ liệu bình luận.');
            console.error('Lỗi khi tải bình luận:', error);
        } finally {
            setIsLoading(false);
        }
    }, [accessToken]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const handleDelete = async (commentId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bình luận này không?')) {
            try {
                await deleteCommentApi(commentId, accessToken);
                // Tải lại danh sách sau khi xóa thành công
                fetchComments();
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa bình luận!');
                console.error('Lỗi khi xóa bình luận:', err);
            }
        }
    };

    const totalPages = Math.ceil(comments.length / itemsPerPage);
    const paginatedComments = comments.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    if (isLoading) return <div className="text-center p-8">Đang tải...</div>;
    if (error) return <div className="text-center p-8 text-red-500">{error}</div>;

    return (
        <div>
            <h1 className="text-3xl font-semibold text-gray-800 mb-6">Quản lý Bình luận ({comments.length})</h1>
            <div className="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Người dùng
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Nội dung
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Phim
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Đánh giá
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Ngày tạo
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hành động
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedComments.map((comment) => (
                            <tr key={comment._id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold text-gray-900">
                                    {comment.user?.username || 'N/A'}
                                </td>
                                <td className="px-6 py-4 text-gray-600 max-w-sm truncate">{comment.content}</td>
                                <td className="px-6 py-4 text-gray-600">{comment.movie?.name || 'N/A'}</td>
                                <td className="px-6 py-4 text-yellow-400 flex items-center">
                                    {comment.rating} <FaStar className="ml-1" />
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {new Date(comment.createdAt).toLocaleDateString('vi-VN')}
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleDelete(comment._id)}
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

            {/* Phân trang */}
            <div className="flex justify-center mt-4 gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        className={`px-3 py-1 border rounded ${
                            currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'
                        }`}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AdminCommentsPage;
