import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getHomeContent,
  getSectionContent,
  updateHomeContent,
  deleteHomeContent
} from '../controllers/homeController.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|mp4|webm|mov/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) cb(null, true);
    else cb(new Error('Only images and videos are allowed!'));
  }
});

const router = express.Router();

// Public route
router.get('/', getHomeContent);
router.get('/:sectionKey', getSectionContent);

// Protected routes
router.post(
  '/',
  authMiddleware,
  upload.fields([
    { name: 'newImages', maxCount: 10 },
    { name: 'newVideos', maxCount: 5 }
  ]),
  updateHomeContent
);

router.delete('/:id', authMiddleware, deleteHomeContent);

export default router;
