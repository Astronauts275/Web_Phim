// controllers/public/banner.controller.js
import Movie from '../../models/Movie.js';

export const getBannerMovies = async (req, res) => {
  try {
    const banners = await Movie.find({ isOnBanner: true, status: 'published' })
      .sort({ updatedAt: -1 })
      .select('name slug poster_url thumb_url content year genres rating');

    res.json({ success: true, data: banners });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
};
