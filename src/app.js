import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRoutes from './interfaces/routes/user.routes.js';
import authRoutes from './interfaces/routes/auth.routes.js';
import { errorHandler } from './interfaces/middlewares/errorHandler.js';

export const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.use(errorHandler);
