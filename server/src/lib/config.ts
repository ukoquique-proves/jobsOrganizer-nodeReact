import dotenv from 'dotenv';
dotenv.config();

export const PORT = parseInt(process.env.PORT || '3001', 10);
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
export const DATABASE_URL = process.env.DATABASE_URL || '';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
// Origins allowed for CORS (can be extended via CORS_ORIGINS env var)
export const CORS_ORIGINS = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',')
  : [FRONTEND_URL];
