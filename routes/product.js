import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.PRODUCT_SERVICE_URL, '/api/v1/products/'),
);

export default router;
