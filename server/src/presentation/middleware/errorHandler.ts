import { Request, Response, NextFunction } from 'express';
import logger from '../../lib/logger.ts';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { ZodError } from 'zod';

export const errorHandler = (error: Error, req: Request, res: Response, _next: NextFunction) => {
  logger.error('Error:', error);

  if (error instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      issues: error.flatten().fieldErrors,
    });
  }

  if (error instanceof PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return res.status(409).json({ error: 'A record with this data already exists' });
      case 'P2025':
        return res.status(404).json({ error: 'Record not found' });
      default:
        return res.status(500).json({ error: 'Database error occurred' });
    }
  }

  return res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
};
