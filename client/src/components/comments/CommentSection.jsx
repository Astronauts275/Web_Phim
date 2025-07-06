// client/src/components/comments/CommentSection.jsx

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { FaStar, FaUserCircle } from 'react-icons/fa';
import { getCommentsByMovieApi, createCommentApi } from '../../services/apiService';
import { Link } from 'react-router-dom';

const StarRating = ({ rating, onRating }) => (
    <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((num) => (
            <FaStar
                key={num}
                onClick={() => onRating(num)}
                className={`cursor-pointer transition-colors ${
                    rating >= num ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-300'
                }`}
                size={20}
            />
        ))}
    </div>
);

const CommentSection = ({ movieId }) => {
    const { user, isAuthenticated, accessToken } = useSelector((state) => state.auth);

    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [newRating, setNewRating] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!movieId) return;

        const fetchComments = async () => {
            try {
                setIsLoading(true);
                const res = await getCommentsByMovieApi(movieId);
                setComments(res.data.data);
            } catch (err) {
                console.error('Lỗi khi tải bình luận:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchComments();
    }, [movieId]);

    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || newRating === 0) {
            setError('Vui lòng nhập nội dung và chọn số sao đánh giá.');
            return;
        }
        if (!isAuthenticated) {
            setError('Bạn cần đăng nhập để bình luận.');
            return;
        }

        try {
            const commentData = { content: newComment, rating: newRating };
            const res = await createCommentApi(movieId, commentData, accessToken);

            // Thêm bình luận mới vào đầu danh sách để user thấy ngay
            setComments((prev) => [res.data.data, ...prev]);

            // Reset form
            setNewComment('');
            setNewRating(0);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Lỗi khi gửi bình luận.');
            console.error('Lỗi khi gửi bình luận:', err);
        }
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm text-white p-6 rounded-lg">
            <h2 className="text-xl font-bold text-green-400 mb-4">Đánh giá & Bình luận</h2>

            {/* Form gửi bình luận */}
            {isAuthenticated ? (
                <form onSubmit={handleSubmitComment} className="mb-8">
                    <p className="mb-2 text-sm text-gray-300">Đánh giá của bạn:</p>
                    <StarRating rating={newRating} onRating={setNewRating} />
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows="3"
                        placeholder={`Viết bình luận với tư cách ${user.username}...`}
                        ss
                        className="w-full p-3 mt-4 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
                    ></textarea>
                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                    <button
                        type="submit"
                        className="mt-2 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 font-semibold transition"
                    >
                        Gửi
                    </button>
                </form>
            ) : (
                <div className="text-center p-4 border border-dashed border-gray-600 rounded-lg">
                    <p>
                        Bạn cần{' '}
                        <Link to="/login" className="text-green-400 font-bold hover:underline">
                            đăng nhập
                        </Link>{' '}
                        để gửi bình luận.
                    </p>
                </div>
            )}

            {/* Danh sách bình luận */}
            <div className="space-y-6">
                {isLoading ? (
                    <p>Đang tải bình luận...</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment._id} className="flex items-start gap-4">
                            <img
                                src={
                                    comment.user.avatar ||
                                    `https://ui-avatars.com/api/?name=${comment.user.username}&background=0D8ABC&color=fff`
                                }
                                alt={comment.user.username}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <p className="font-bold">{comment.user.username}</p>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <FaStar
                                                key={num}
                                                className={`${
                                                    comment.rating >= num ? 'text-yellow-400' : 'text-gray-500'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-400 mb-2">
                                    {new Date(comment.createdAt).toLocaleString('vi-VN')}
                                </p>
                                <p className="text-gray-200 text-base">{comment.content}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CommentSection;
