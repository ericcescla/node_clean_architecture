import { Router } from 'express';
import { UserRepositoryPostgres } from '../../infrastructure/repositories/UserRepositoryPostgres.js';
import { AuthController } from '../controllers/AuthController.js';

const router = Router();
const controller = new AuthController(new UserRepositoryPostgres());

router.post('/login', controller.login);
router.post('/logout', controller.logout);

export default router;
