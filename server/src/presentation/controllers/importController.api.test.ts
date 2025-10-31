import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import app from '../../index.ts';
import prisma from '../../lib/prisma.ts';

describe('POST /api/import/markdown', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });
  it('returns import result', async () => {
    const res = await request(app).post('/api/import/markdown');

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('created');
    expect(res.body).toHaveProperty('skipped');
    expect(res.body).toHaveProperty('errors');
  });
});
