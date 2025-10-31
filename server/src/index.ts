import express from 'express';

import helmet from 'helmet';
import morgan from 'morgan';

import jobRoutes from './presentation/routes/jobs.ts';
import responseRoutes from './presentation/routes/responses.ts';
import importRoutes from './presentation/routes/import.ts';

import { errorHandler } from './presentation/middleware/errorHandler.ts';

import path from 'path';
import { fileURLToPath } from 'url';

import { corsMiddleware } from './middleware/cors.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(helmet());
app.use(corsMiddleware);
app.options('*', corsMiddleware); // Enable pre-flight for all routes
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/jobs', jobRoutes);
app.use('/api/responses', responseRoutes);
app.use('/api/import', importRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve static frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'public')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

// Error handling
app.use(errorHandler);

export default app;
