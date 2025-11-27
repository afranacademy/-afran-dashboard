export interface RawResponseRow {
  resultId: string
  resultCreatedAt: string
  userId: string | null
  userFullName: string | null
  userPhone: string | null
  testId: string
  testSlug: string
  testTitle: string
  totalScore: number | null
  resultCategory: string | null
  answerId: string
  questionId: string
  questionNumber: number
  questionText: string
  choiceId: string | null
  choiceLabel: string | null
  choiceValue: number | null
  answerValue: number | null
}

export type RawResponseApiResponse = {
  totalCount: number
  page: number
  pageSize: number
  rows: RawResponseRow[]
}
