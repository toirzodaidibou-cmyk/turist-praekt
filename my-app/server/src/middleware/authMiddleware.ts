import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const secret = process.env.ADMIN_SECRET || 'admin-token-123';
  
  if (authHeader === `Bearer ${secret}`) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized. Please provide valid admin credentials.' });
  }
};

