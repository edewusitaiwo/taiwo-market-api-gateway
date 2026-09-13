import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(
  createServiceProxy(process.env.ADMIN_SERVICE_URL, '/api/v1/admins/'),
);

export default router;
