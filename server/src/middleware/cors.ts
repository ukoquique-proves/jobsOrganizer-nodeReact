import cors from 'cors';
import { CORS_ORIGINS } from '../lib/config.js';

export const corsMiddleware = cors({
  origin: CORS_ORIGINS,
  credentials: true,
});
