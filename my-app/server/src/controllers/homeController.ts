import { Request, Response } from 'express';
import HomeContent from '../models/HomeContent.ts';

// Get all home content
export const getHomeContent = async (_req: Request, res: Response) => {
  try {
    const content = await HomeContent.find().sort({ order: 1 });
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get content for a specific section
export const getSectionContent = async (req: Request, res: Response) => {
  try {
    const content = await HomeContent.findOne({ sectionKey: req.params.sectionKey });
    if (!content) return res.status(404).json({ message: 'Section not found' });
    res.status(200).json(content);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Create or Update home content
export const updateHomeContent = async (req: Request, res: Response) => {
  try {
    const { sectionKey } = req.body;
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    // Handle images
    let images = req.body.images || [];
    if (typeof images === 'string') {
      try {
        if (images.startsWith('[')) {
          images = JSON.parse(images);
        } else {
          images = images.split(',').map((s: string) => s.trim()).filter(Boolean);
        }
      } catch (e) {
        images = [];
      }
    }
    if (files && files.newImages) {
      const uploadedPaths = files.newImages.map((f) => `/uploads/${f.filename}`);
      images = [...images, ...uploadedPaths];
    }

    // Handle videos
    let videos = req.body.videos || [];
    if (typeof videos === 'string') {
      try {
        if (videos.startsWith('[')) {
          videos = JSON.parse(videos);
        } else {
          videos = videos.split(',').map((s: string) => s.trim()).filter(Boolean);
        }
      } catch (e) {
        videos = [];
      }
    }
    if (files && files.newVideos) {
      const uploadedPaths = files.newVideos.map((f) => `/uploads/${f.filename}`);
      videos = [...videos, ...uploadedPaths];
    }

    // Parse items if they come as a JSON string
    let items = req.body.items || [];
    if (typeof items === 'string') {
      try {
        items = JSON.parse(items);
      } catch (e) {
        items = [];
      }
    }

    const updateData = {
      ...req.body,
      images,
      videos,
      items
    };

    const content = await HomeContent.findOneAndUpdate(
      { sectionKey },
      updateData,
      { new: true, upsert: true }
    );

    res.status(200).json(content);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

// Delete section content
export const deleteHomeContent = async (req: Request, res: Response) => {
  try {
    const content = await HomeContent.findByIdAndDelete(req.params.id);
    if (!content) return res.status(404).json({ message: 'Content not found' });
    res.status(200).json({ message: 'Section content deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
