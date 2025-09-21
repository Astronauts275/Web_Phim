// routes/public/banner.routes.js
import express from 'express';
import { getBannerMovies } from '../../controllers/public/banner.controller.js';
const router = express.Router();

router.get('/', getBannerMovies);

export default router;
