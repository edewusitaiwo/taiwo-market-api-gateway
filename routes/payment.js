import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.PAYMENT_SERVICE_URL, '/api/v1/payments/'),
);

export default router;
