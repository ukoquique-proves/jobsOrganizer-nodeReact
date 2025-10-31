import { describe, it, expect } from 'vitest';
import { normalizeContactInfo } from '../contactUtils';
import type { Job } from '../../../../shared/types.ts';

describe('normalizeContactInfo', () => {
  it('keeps valid http URL unchanged', () => {
    const job = {
      comments: 'Initial comments',
      contactInfo: { website: 'https://example.com' },
    } as Job;
    const result = normalizeContactInfo(job);

    expect(result.contactInfo?.website).toBe('https://example.com');
    expect(result.comments).toBe('Initial comments');
  });

  it('moves invalid URL into comments and clears website', () => {
    const job = { comments: 'Note', contactInfo: { website: 'example.com' } } as Job;
    const result = normalizeContactInfo(job);

    expect(result.contactInfo?.website).toBeUndefined();
    expect(result.comments).toBe('Note\nexample.com');
  });

  it('handles missing initial comments', () => {
    const job = { comments: undefined, contactInfo: { website: '://bad-url' } } as Job;
    const result = normalizeContactInfo(job);

    expect(result.contactInfo?.website).toBeUndefined();
    expect(result.comments).toBe('://bad-url');
  });

  it('does nothing when website is undefined', () => {
    const job = { comments: 'All good', contactInfo: { website: undefined } } as Job;
    const result = normalizeContactInfo(job);

    expect(result.contactInfo?.website).toBeUndefined();
    expect(result.comments).toBe('All good');
  });
});
