import {
  createProxyMiddleware,
  fixRequestBody,
  responseInterceptor,
} from 'http-proxy-middleware';

export const createServiceProxy = (target, basePath) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,

    pathRewrite: {
      '^/': basePath,
    },

    selfHandleResponse: true,

    on: {
      proxyReq: (proxyReq, req, res) => {
        proxyReq.setHeader('X-From-Gateway', 'TrustedGateway123');

        // Gateway → Payment Service authentication
        proxyReq.setHeader('X-Service-Token', process.env.SERVICE_TOKEN);

        // Stripe webhook
        const isStripeWebhook = req.originalUrl.includes('/webhooks/stripe');

        if (isStripeWebhook) {
          // req.body is a Buffer because of express.raw()
          if (req.body) {
            proxyReq.setHeader('Content-Type', 'application/json');

            proxyReq.setHeader('Content-Length', req.body.length);

            proxyReq.write(req.body);
          }

          return;
        }

        // Normal requests — forward user's JWT
        if (req.headers.cookie) {
          const match = req.headers.cookie.match(
            /(?:^|; )my_auth_token=([^;]*)/,
          );

          if (match) {
            const rawToken = match[1];
            const cleanToken = decodeURIComponent(rawToken).trim();
            console.log('rawToken:', rawToken);
            console.log('cleanToken:', cleanToken);
            proxyReq.setHeader('Authorization', `Bearer ${cleanToken}`);
          } else {
            console.log('req.headers.cookie:', req.headers.cookie);
          }
          console.log('Received nothing');
        }

        fixRequestBody(proxyReq, req);
      },

      proxyRes: responseInterceptor(
        async (responseBuffer, proxyRes, req, res) => {
          const backendResponseText = responseBuffer.toString('utf8');

          if (req.path.endsWith('/login') && proxyRes.statusCode === 200) {
            try {
              const data = JSON.parse(backendResponseText);

              const secretToken = data.token;

              res.setHeader(
                'Set-Cookie',
                `my_auth_token=${secretToken}; HttpOnly; Path=/; SameSite=None`,
              );

              return JSON.stringify({
                success: true,
                message: 'Logged in successfully!',
                token: secretToken,
                user: data.data.user,
              });
            } catch (e) {
              return backendResponseText;
            }
          }

          return backendResponseText;
        },
      ),
    },
  });
