import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import compression from 'compression';

import productRoutes from './routes/product.js';
import userRoutes from './routes/user.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/order.js';
import paymentRoutes from './routes/payment.js';
import reviewRoutes from './routes/review.js';
import notificationRoutes from './routes/notification.js';
import adminRoutes from './routes/admin.js';
import wishlistRoutes from './routes/wishlist.js';
import supportsRoutes from './routes/support.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(cookieParser());

app.enable('trust proxy');

const allowedOrigins = ['http://localhost:5173', `${process.env.FRONTEND_URL}`];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

app.options('/*path', cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan('dev'));
app.use(helmet());
app.use(compression());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

app.use((req, res, next) => {
  next();
});

app.use('/api/v1/products', productRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/carts', cartRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/admins', adminRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/supports', supportsRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'message',
    message: 'API gateway is running',
  });
});

export default app;
