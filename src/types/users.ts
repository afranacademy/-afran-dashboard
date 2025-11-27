export type UserListItem = {
  userId: string
  fullName: string | null
  phone: string | null
  firstTestAt: string | null
  lastTestAt: string | null
  testsCount: number
  lastLevel: string | null
}

export type UserDetailResult = {
  resultId: string
  createdAt: string
  testId: string
  testSlug: string
  testTitle: string
  totalScore: number
  category: string
}

export type UserDetailStats = {
  totalTests: number
  firstTestAt: string | null
  lastTestAt: string | null
  levelDistribution: Array<{
    category: string
    count: number
  }>
}

export type UserDetail = {
  user: {
    id: string
    fullName: string | null
    phone: string | null
    createdAt: string
  }
  stats: UserDetailStats
  results: UserDetailResult[]
}

export interface UserResultSummary {
  testId: string
  resultId: string
  testSlug: string
  testTitle: string
  totalScore: number
  resultCategory: string | null
  resultCreatedAt: string
}

export interface UserDetailResponse {
  user: {
    id: string
    phone: string | null
    fullName?: string | null
  }
  results: UserResultSummary[]
}
