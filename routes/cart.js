import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { createServiceProxy } from '../utils/createProxy.js';

const router = Router();

router.use(createServiceProxy(process.env.CART_SERVICE_URL, '/api/v1/carts/'));

export default router;
