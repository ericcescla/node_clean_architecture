import express from 'express';
import userRoutes from './interfaces/routes/user.routes.js';
import { errorHandler } from './interfaces/middlewares/errorHandler.js';

export const app = express();

app.use((req, res, next) => {
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
next();
});

app.use(express.json());
app.use('/api/users', userRoutes);

app.use(errorHandler);