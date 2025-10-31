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
