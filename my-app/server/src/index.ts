import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.ts';
import placeRoutes from './routes/placeRoutes.ts';
import notificationRoutes from './routes/notificationRoutes.ts';
import homeRoutes from './routes/homeRoutes.ts';
import messageRoutes from './routes/messageRoutes.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images statically
const uploadsDir = path.join(__dirname, '../../uploads');
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/places', placeRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/home-content', homeRoutes);
app.use('/api/messages', messageRoutes);

app.get('/', (_req, res) => {
  res.send('TajikWonders Tourism API is running ✅');
});

// Connect to DB and Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
});
