import { Request, Response, NextFunction } from 'express';

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'admin-secret-123';

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers['x-admin-token'];

    if (!token) {
        res.status(401).json({ message: 'Missing authentication token' });
        return;
    }

    if (token !== ADMIN_TOKEN) {
        res.status(403).json({ message: 'Invalid authentication token' });
        return;
    }

    next();
};
