import { Job } from '../../../shared/types.ts';

/**
 * Normalize contact info for display:
 * - Move invalid URLs into comments
 * - Clear non-http URLs
 */
export function normalizeContactInfo(job: Job): Job {
  const rawWebsite = job.contactInfo?.website;
  let comments = job.comments;
  let website = rawWebsite;

  if (rawWebsite && !/^https?:\/\//i.test(rawWebsite)) {
    comments = comments ? `${comments}\n${rawWebsite}` : rawWebsite;
    website = undefined;
  }

  return {
    ...job,
    comments,
    contactInfo: {
      ...job.contactInfo,
      website,
    },
  };
}
