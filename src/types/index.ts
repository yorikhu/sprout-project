// 分类类型
export interface Category {
  id: string
  name: string
  description: string
  icon: string
  color: string
  questionCount: number
  difficulty: string
}

// 分类数据结构
export interface CategoriesData {
  categories: Category[]
}

// 题目类型
export type QuestionType = 'single' | 'multiple'

// 题目难度
export type Difficulty = '初级' | '中级' | '高级'

// 题目结构
export interface Question {
  id: string
  type: QuestionType
  question: string
  options: string[]
  answer: string | string[]
  explanation: string
  difficulty: Difficulty
  tags: string[]
}

// 题目数据结构
export interface QuestionsData {
  categoryId: string
  version: string
  lastUpdated: string
  questions: Question[]
}

// 分类进度
export interface CategoryProgress {
  answered: number
  correct: number
  wrongQuestions: string[]
  bookmarked: string[]
}

// 题目历史记录
export interface QuestionHistory {
  isCorrect: boolean
  timestamp: number
  attempts: number
}

// 用户进度
export interface UserProgress {
  userId: string
  totalAnswered: number
  totalCorrect: number
  categoryProgress: Record<string, CategoryProgress>
  questionHistory: Record<string, QuestionHistory>
}

// 刷题模式
export type PracticeMode = 'sequential' | 'random' | 'wrong' | 'bookmarked'
