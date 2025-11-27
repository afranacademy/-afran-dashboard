export type OverviewLevelDistributionItem = {
  category: string; // e.g. "low" | "medium" | "high"
  count: number;
};

export type OverviewTestsOverTimeItem = {
  day: string; // ISO date (yyyy-mm-dd)
  count: number;
};

export type OverviewTestTypeDistributionItem = {
  test_id: string;
  slug: string;
  title: string;
  count: number;
};

export type OverviewRawResponse = {
  totalTests: number;
  uniqueUsers: number;
  levelDistribution: OverviewLevelDistributionItem[];
  testsOverTime: OverviewTestsOverTimeItem[];
  testTypeDistribution: OverviewTestTypeDistributionItem[];
};

/**
 * OverviewResponse
 *  - Enriched version returned by the API
 *  - Includes derived metrics like avgTestsPerUser
 */
export type OverviewResponse = OverviewRawResponse & {
  avgTestsPerUser: number;
};
