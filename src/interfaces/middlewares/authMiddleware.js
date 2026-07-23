import jwt from 'jsonwebtoken';
import { AppError } from '../../domain/error/appError.js';

export const authenticate = (req, res, next) => {
    try {
        const token = req.cookies?.accessToken;

        if (!token) {
            throw new AppError('Authentication cookie is required', 401);
        }

        if (!process.env.JWT_SECRET) {
            throw new AppError('JWT secret is not configured', 500);
        }

        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return next(new AppError('Invalid or expired token', 401));
        }

        next(error);
    }
};
