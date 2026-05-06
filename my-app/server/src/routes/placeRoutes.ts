import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getPlaces,
  getPlaceById,
  getPlaceBySlug,
  createPlace,
  updatePlace,
  deletePlace,
  likePlace,
  getComments,
  addComment,
  deleteComment,
  getDashboardStats
} from '../controllers/placeController.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Multer storage config
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, path.join(__dirname, '../../../uploads'));
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit for videos
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|mp4|webm|mov/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb(new Error('Only images and video files are allowed!'));
  }
});

const router = express.Router();

// Dashboard stats
router.get('/stats/dashboard', authMiddleware, getDashboardStats);

// Public routes
router.get('/', getPlaces);
router.get('/slug/:slug', getPlaceBySlug);
router.get('/:id', getPlaceById);
router.post('/:id/like', likePlace);
router.get('/:id/comments', getComments);
router.post('/:id/comments', addComment);

// Protected routes (require admin auth)
router.post(
  '/',
  authMiddleware,
  upload.fields([
    { name: 'images', maxCount: 20 },
    { name: 'coverImage', maxCount: 1 },
    { name: 'videos', maxCount: 10 }
  ]),
  createPlace
);
router.put(
  '/:id',
  authMiddleware,
  upload.fields([
    { name: 'images', maxCount: 20 },
    { name: 'coverImage', maxCount: 1 },
    { name: 'videos', maxCount: 10 }
  ]),
  updatePlace
);
router.delete('/:id', authMiddleware, deletePlace);
router.delete('/:id/comments/:commentId', authMiddleware, deleteComment);

export default router;
