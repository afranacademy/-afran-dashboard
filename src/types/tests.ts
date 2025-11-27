export type TestListItem = {
  testId: string;
  slug: string;
  title: string;
  totalRuns: number;
  uniqueUsers: number;
  avgScore: number;
  levelLow: number;
  levelMedium: number;
  levelHigh: number;
};

export type TestsListResponse = {
  items: TestListItem[];
};

export type TestInfo = {
  id: string;
  slug: string;
  title: string;
};

export type TestLevelDistributionItem = {
  category: string;
  count: number;
};

export type TestStats = {
  totalRuns: number;
  uniqueUsers: number;
  avgScore: number;
  levelDistribution: TestLevelDistributionItem[];
};

export type TestDailyItem = {
  day: string; // ISO date: yyyy-mm-dd
  count: number;
};

export type QuestionAverageItem = {
  questionId: string;
  questionNumber: number;
  questionText: string;
  avgValue: number;
};

export type RecentResultItem = {
  resultId: string;
  createdAt: string;
  userId: string;
  fullName: string | null;
  phone: string | null;
  totalScore: number;
  category: string;
};

export type TestDetailResponse = {
  test: TestInfo;
  stats: TestStats;
  daily: TestDailyItem[];
  questionAverages: QuestionAverageItem[];
  recentResults: RecentResultItem[];
};
