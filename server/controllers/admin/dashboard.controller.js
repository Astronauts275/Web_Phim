const User = require('../../models/user.model.js');
const Movie = require('../../models/movie.model.js');
const Genre = require('../../models/genre.model.js');

const getAdminStats = async (req, res) => {
    try {
        const totalMovies = await Movie.countDocuments();
        const totalGenres = await Genre.countDocuments();
        const totalViews = await Movie.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]);
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalAdmins = await User.countDocuments({ role: 'admin' });

        res.status(200).json({
            totalMovies,
            totalGenres,
            totalViews: totalViews[0]?.total || 0,
            totalUsers,
            totalAdmins,
        });
    } catch (error) {
        console.error('Lỗi lấy thống kê:', error);
        res.status(500).json({ message: 'Lỗi server khi lấy thống kê' });
    }
};

module.exports = { getAdminStats };
