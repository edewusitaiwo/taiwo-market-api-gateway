import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(createServiceProxy(process.env.USER_SERVICE_URL, '/api/v1/users/'));

export default router;
