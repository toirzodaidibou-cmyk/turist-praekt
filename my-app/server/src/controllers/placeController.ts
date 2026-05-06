import { Request, Response } from 'express';
import Place from '../models/Place.ts';
import Comment from '../models/Comment.ts';
import Notification from '../models/Notification.ts';

// Get all places
export const getPlaces = async (req: Request, res: Response) => {
  try {
    const places = await Place.find().sort({ createdAt: -1 });
    res.status(200).json(places);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get single place by ID
export const getPlaceById = async (req: Request, res: Response) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });
    res.status(200).json(place);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get single place by slug
export const getPlaceBySlug = async (req: Request, res: Response) => {
  try {
    const place = await Place.findOne({ slug: req.params.slug });
    if (!place) return res.status(404).json({ message: 'Place not found' });
    res.status(200).json(place);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Like or unlike a place
export const likePlace = async (req: Request, res: Response) => {
  try {
    const { action } = req.body;
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });

    if (action === 'unlike' && place.likes > 0) {
      place.likes -= 1;
    } else if (action === 'like') {
      place.likes += 1;
      const notification = new Notification({
        type: 'like',
        placeId: place._id,
        placeName: place.name,
        message: `Someone liked ${place.name}`
      });
      await notification.save();
    }

    await place.save();
    res.status(200).json({ likes: place.likes });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get comments for a place
export const getComments = async (req: Request, res: Response) => {
  try {
    const comments = await Comment.find({ placeId: req.params.id }).sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Add comment to a place
export const addComment = async (req: Request, res: Response) => {
  try {
    const { name, text } = req.body;
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });

    const newComment = new Comment({ placeId: place._id, name, text });
    const savedComment = await newComment.save();

    const notification = new Notification({
      type: 'comment',
      placeId: place._id,
      placeName: place.name,
      message: `${name} commented on ${place.name}: "${text.substring(0, 50)}..."`
    });
    await notification.save();

    res.status(201).json(savedComment);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

// Delete comment
export const deleteComment = async (req: Request, res: Response) => {
  try {
    await Comment.findByIdAndDelete(req.params.commentId);
    res.status(200).json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Create place
export const createPlace = async (req: Request, res: Response) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    
    // Handle gallery images
    let images = req.body.images || [];
    if (typeof images === 'string') {
      images = images.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (files && files.images) {
      const uploadedPaths = files.images.map((f) => `/uploads/${f.filename}`);
      images = [...images, ...uploadedPaths];
    }

    // Handle cover image
    let coverImage = req.body.coverImage || '';
    if (files && files.coverImage && files.coverImage[0]) {
      coverImage = `/uploads/${files.coverImage[0].filename}`;
    }

    // Handle videos
    let videos = req.body.videos || [];
    if (typeof videos === 'string') {
      videos = videos.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (files && files.videos) {
      const uploadedPaths = files.videos.map((f) => `/uploads/${f.filename}`);
      videos = [...videos, ...uploadedPaths];
    }

    const placeData = { ...req.body, images, coverImage, videos };

    // Auto-generate slug if not provided
    if (!placeData.slug) {
      placeData.slug = placeData.name
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '_')
        .substring(0, 50);
    }

    const newPlace = new Place(placeData);
    const savedPlace = await newPlace.save();
    res.status(201).json(savedPlace);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

// Update place
export const updatePlace = async (req: Request, res: Response) => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    // Handle gallery images
    let images = req.body.images || undefined;
    if (typeof images === 'string') {
      images = images.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (files && files.images && files.images.length > 0) {
      const uploadedPaths = files.images.map((f) => `/uploads/${f.filename}`);
      images = [...(images || []), ...uploadedPaths];
    }

    // Handle cover image
    let coverImage = req.body.coverImage || undefined;
    if (files && files.coverImage && files.coverImage[0]) {
      coverImage = `/uploads/${files.coverImage[0].filename}`;
    }

    // Handle videos
    let videos = req.body.videos || undefined;
    if (typeof videos === 'string') {
      videos = videos.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
    if (files && files.videos && files.videos.length > 0) {
      const uploadedPaths = files.videos.map((f) => `/uploads/${f.filename}`);
      videos = [...(videos || []), ...uploadedPaths];
    }

    const updateData = { ...req.body };
    if (images !== undefined) updateData.images = images;
    if (coverImage !== undefined) updateData.coverImage = coverImage;
    if (videos !== undefined) updateData.videos = videos;

    const updatedPlace = await Place.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedPlace) return res.status(404).json({ message: 'Place not found' });
    res.status(200).json(updatedPlace);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

// Delete place
export const deletePlace = async (req: Request, res: Response) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });
    // Also delete associated comments
    await Comment.deleteMany({ placeId: req.params.id });
    res.status(200).json({ message: 'Place deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get dashboard stats
export const getDashboardStats = async (_req: Request, res: Response) => {
  try {
    const [places, comments, likesAgg, recentComments] = await Promise.all([
      Place.countDocuments(),
      Comment.countDocuments(),
      Place.aggregate([{ $group: { _id: null, totalLikes: { $sum: '$likes' } } }]),
      Comment.find().sort({ createdAt: -1 }).limit(10).populate('placeId', 'name')
    ]);

    const totalLikes = likesAgg[0]?.totalLikes || 0;

    res.status(200).json({
      totalPlaces: places,
      totalComments: comments,
      totalLikes,
      recentComments
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
