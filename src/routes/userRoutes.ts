import { Router } from 'express';
import { getAllUsers, getUserById } from '../controllers/userController';
import { config } from '../config';
const router = Router();

router.get(`${config.userRoute}`, getAllUsers);
router.get(`${config.userRoute}/:id`, getUserById);
export default router;
