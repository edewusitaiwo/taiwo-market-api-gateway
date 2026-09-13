import { Router } from 'express';
import { createServiceProxy } from '../utils/createProxy.js';
import { createProxyMiddleware } from 'http-proxy-middleware';

const router = Router();

router.post(
  '/stripe',
  createProxyMiddleware({
    target: process.env.PAYMENT_SERVICE_URL,
    changeOrigin: true,

    pathRewrite: {
      '^/stripe': '/api/v1/webhooks/stripe',
    },

    on: {
      proxyReq: (proxyReq, req) => {
        // Forward service authentication
        proxyReq.setHeader('X-Service-Token', process.env.SERVICE_TOKEN);

        // Stripe webhook body was already read by express.raw()
        if (Buffer.isBuffer(req.body)) {
          proxyReq.setHeader('Content-Type', 'application/json');
          proxyReq.setHeader('Content-Length', req.body.length);

          proxyReq.write(req.body);
        }
      },
    },
  }),
);

export default router;
