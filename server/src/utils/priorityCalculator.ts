import { Job, Priority } from '@prisma/client';

// Configuration for priority scoring rules
export interface MatchingRule {
  pattern: RegExp;
  weight: number;
}

export interface Thresholds {
  high: number;
  medium: number;
}

export interface PriorityConfig {
  locationRules: MatchingRule[];
  technologyRules: MatchingRule[];
  compensationRules: MatchingRule[];
  thresholds: Thresholds;
}

export const defaultPriorityConfig: PriorityConfig = {
  locationRules: [
    { pattern: /uruguay|montevideo/i, weight: 3 },
    { pattern: /remote|latin america/i, weight: 2 },
    { pattern: /.*/i, weight: 1 },
  ],
  technologyRules: [{ pattern: /java/i, weight: 2 }],
  compensationRules: [{ pattern: /\$/i, weight: 1 }],
  thresholds: {
    high: 5,
    medium: 3,
  },
};

// The Job type from the parsed markdown might not be complete
type PartialJob = Partial<Job> & {
  technologies?: string[];
  salary?: string;
  location?: string;
};

export const calculatePriority = (
  job: PartialJob,
  config: PriorityConfig = defaultPriorityConfig
): Priority => {
  let score = 0;

  // Location scoring based on config rules
  if (job.location) {
    for (const rule of config.locationRules) {
      if (rule.pattern.test(job.location)) {
        score += rule.weight;
        break;
      }
    }
  }

  // Technology scoring based on config rules
  if (job.technologies) {
    for (const rule of config.technologyRules) {
      if (job.technologies.some(tech => rule.pattern.test(tech))) {
        score += rule.weight;
      }
    }
  }

  // Compensation scoring based on config rules
  if (job.salary) {
    for (const rule of config.compensationRules) {
      if (rule.pattern.test(job.salary)) {
        score += rule.weight;
      }
    }
  }

  // Determine priority based on thresholds
  if (score >= config.thresholds.high) return 'HIGH';
  if (score >= config.thresholds.medium) return 'MEDIUM';

  return 'LOW';
};
