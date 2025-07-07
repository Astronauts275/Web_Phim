import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { getAllCommentsForAdminApi, deleteCommentApi } from '../../services/apiService';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Component con để hiển thị sao đánh giá
const StarRating = ({ rating }) => (
    <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'} />
        ))}
    </div>
);

const AdminCommentsPage = () => {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const { accessToken } = useSelector((state) => state.auth);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Logic fetch và delete giữ nguyên
    const fetchComments = useCallback(async () => {
        if (!accessToken) return;
        try {
            setIsLoading(true);
            const response = await getAllCommentsForAdminApi(accessToken);
            setComments(response.data.data);
        } catch (error) {
            setError('Đã xảy ra lỗi khi tải dữ liệu bình luận.');
            console.error('Error fetching comments:', error);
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
                fetchComments();
            } catch (err) {
                alert('Đã xảy ra lỗi khi xóa bình luận!');
                console.error('Error deleting comment:', err);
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

            <div className="space-y-3">
                {/* Header cho danh sách - chỉ hiển thị trên desktop */}
                <div className="hidden md:grid grid-cols-5 gap-4 px-4 py-2 font-bold text-gray-600 bg-gray-50 rounded-lg">
                    <span>Người dùng</span>
                    <span className="col-span-2">Nội dung</span>
                    <span>Phim</span>
                    <span className="text-right">Hành động</span>
                </div>

                {/* Danh sách các thẻ bình luận */}
                {paginatedComments.length > 0 ? (
                    paginatedComments.map((comment) => (
                        <div
                            key={comment._id}
                            className="bg-white rounded-lg shadow-md p-4 grid grid-cols-2 md:grid-cols-5 gap-4 items-start"
                        >
                            {/* --- Cấu trúc cho Mobile --- */}
                            <div className="col-span-2 md:hidden">
                                <div className="flex items-center gap-3 mb-2">
                                    <img
                                        src={
                                            comment.user?.avatar ||
                                            `https://ui-avatars.com/api/?name=${comment.user?.username}`
                                        }
                                        alt="avatar"
                                        className="w-8 h-8 rounded-full object-cover"
                                    />
                                    <span className="font-semibold text-gray-900">
                                        {comment.user?.username || 'N/A'}
                                    </span>
                                </div>
                                <div className="mb-2">
                                    <StarRating rating={comment.rating} />
                                </div>
                                <p className="text-sm text-gray-700 mb-2">{comment.content}</p>
                                <p className="text-xs text-gray-500">
                                    Phim:
                                    <Link
                                        to={`/phim/${comment.movie?.slug}`}
                                        className="text-blue-600 hover:underline ml-1"
                                    >
                                        {comment.movie?.name || 'N/A'}
                                    </Link>
                                </p>
                                <p className="text-xs text-gray-500">
                                    Ngày: {new Date(comment.createdAt).toLocaleString('vi-VN')}
                                </p>
                            </div>

                            {/* --- Cấu trúc cho Desktop --- */}
                            <span className="hidden md:block font-semibold text-gray-900">
                                {comment.user?.username || 'N/A'}
                            </span>
                            <div className="hidden md:block col-span-2">
                                <StarRating rating={comment.rating} />
                                <p className="text-sm text-gray-600 mt-1">{comment.content}</p>
                            </div>
                            <Link
                                to={`/phim/${comment.movie?.slug}`}
                                className="hidden md:block text-blue-600 hover:underline text-sm font-medium"
                            >
                                {comment.movie?.name || 'N/A'}
                            </Link>

                            {/* Nút hành động */}
                            <div className="col-span-2 md:col-span-1 flex justify-end">
                                <button
                                    onClick={() => handleDelete(comment._id)}
                                    className="font-medium text-red-600 hover:underline"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center py-8 text-gray-500">Chưa có bình luận nào.</p>
                )}
            </div>

            {/* Phân trang */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-6 space-x-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-1 rounded ${
                                page === currentPage
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                            }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminCommentsPage;
