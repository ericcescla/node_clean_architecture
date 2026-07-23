import { Router } from 'express';
import { UserRepositoryPostgres } from '../../infrastructure/repositories/UserRepositoryPostgres.js';
import { UserController } from '../controllers/UserController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();
const controller = new UserController(new UserRepositoryPostgres());

router.post('/', authenticate, controller.create);
router.get('/', authenticate, controller.getAll);
router.get('/:id', authenticate, controller.getById);
router.put('/:id', authenticate, controller.update);
router.delete('/:id', authenticate, controller.delete);

export default router;
