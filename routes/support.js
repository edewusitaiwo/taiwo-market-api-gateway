import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.SUPPORT_SERVICE_URL, '/api/v1/supports/'),
);

export default router;
