import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.REVIEW_SERVICE_URL, '/api/v1/reviews/'),
);

export default router;
