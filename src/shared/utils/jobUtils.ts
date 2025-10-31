import { Job, Priority } from '../../../shared/types.ts';
import { defaultPriorityConfig, PriorityConfig } from '../../config/priorityConfig';

/**
 * Calculate job priority based on location, technologies, and compensation.
 */
export const calculatePriority = (
  job: Job,
  config: PriorityConfig = defaultPriorityConfig
): Priority => {
  let score = 0;

  // Location scoring based on config rules
  for (const rule of config.locationRules) {
    if (rule.pattern.test(job.location)) {
      score += rule.weight;
      break;
    }
  }

  // Technology scoring based on config rules
  for (const rule of config.technologyRules) {
    if (job.technologies.some((tech: string) => rule.pattern.test(tech))) {
      score += rule.weight;
    }
  }

  // Compensation scoring based on config rules
  for (const rule of config.compensationRules) {
    if (job.salary && rule.pattern.test(job.salary)) {
      score += rule.weight;
    }
  }

  // Determine priority based on thresholds
  if (score >= config.thresholds.high) return 'high';
  if (score >= config.thresholds.medium) return 'medium';

  return 'low';
};

/**
 * Get CSS classes for priority badges.
 */
export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'high':
      return 'text-red-600 bg-red-50';
    case 'medium':
      return 'text-yellow-600 bg-yellow-50';
    case 'low':
      return 'text-green-600 bg-green-50';
    default:
      return '';
  }
};

/**
 * Get CSS classes for status badges.
 */
export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'new':
      return 'text-blue-600 bg-blue-50';
    case 'reviewing':
      return 'text-purple-600 bg-purple-50';
    case 'applied':
      return 'text-indigo-600 bg-indigo-50';
    case 'interview_scheduled':
      return 'text-orange-600 bg-orange-50';
    case 'interviewed':
      return 'text-cyan-600 bg-cyan-50';
    case 'awaiting_response':
      return 'text-yellow-600 bg-yellow-50';
    case 'offer_received':
      return 'text-green-600 bg-green-50';
    case 'rejected':
      return 'text-red-600 bg-red-50';
    case 'withdrawn':
      return 'text-gray-600 bg-gray-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

/**
 * Format snake_case status into Title Case.
 */
export const formatStatus = (status: string): string => {
  return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};
