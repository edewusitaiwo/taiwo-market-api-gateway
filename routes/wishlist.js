import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.WISHLIST_SERVICE_URL, '/api/v1/wishlist/'),
);

export default router;
