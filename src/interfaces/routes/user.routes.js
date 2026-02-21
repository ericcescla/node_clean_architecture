import { Router } from 'express';
import { UserRepositoryPostgres } from '../../infrastructure/repositories/UserRepositoryPostgres.js';
import { UserController } from '../controllers/UserController.js';

const router = Router();
const controller = new UserController(new UserRepositoryPostgres());

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;