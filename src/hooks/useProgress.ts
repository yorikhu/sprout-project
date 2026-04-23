import { useLocalStorage } from './useLocalStorage'
import type { UserProgress, CategoryProgress, QuestionHistory } from '../types'

const PROGRESS_STORAGE_KEY = 'sprout-progress'

/**
 * 初始化用户进度
 */
function createInitialProgress(): UserProgress {
  return {
    userId: `user-${Date.now()}`,
    totalAnswered: 0,
    totalCorrect: 0,
    categoryProgress: {},
    questionHistory: {},
  }
}

/**
 * 初始化分类进度
 */
function createInitialCategoryProgress(): CategoryProgress {
  return {
    answered: 0,
    correct: 0,
    wrongQuestions: [],
    bookmarked: [],
  }
}

/**
 * 用户进度管理 Hook
 */
export function useProgress() {
  const [progress, setProgress] = useLocalStorage<UserProgress>(
    PROGRESS_STORAGE_KEY,
    createInitialProgress()
  )

  /**
   * 更新题目答题结果
   */
  const updateQuestionResult = (categoryId: string, questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const newProgress = { ...prev }
      const now = Date.now()

      // 更新全局统计
      newProgress.totalAnswered += 1
      if (isCorrect) {
        newProgress.totalCorrect += 1
      }

      // 更新分类进度
      if (!newProgress.categoryProgress[categoryId]) {
        newProgress.categoryProgress[categoryId] = createInitialCategoryProgress()
      }

      const categoryProgress = newProgress.categoryProgress[categoryId]
      categoryProgress.answered += 1
      if (isCorrect) {
        categoryProgress.correct += 1
        // 从错题列表中移除
        categoryProgress.wrongQuestions = categoryProgress.wrongQuestions.filter(
          (id) => id !== questionId
        )
      } else {
        // 添加到错题列表（如果不存在）
        if (!categoryProgress.wrongQuestions.includes(questionId)) {
          categoryProgress.wrongQuestions.push(questionId)
        }
      }

      // 更新题目历史
      const existingHistory = newProgress.questionHistory[questionId]
      newProgress.questionHistory[questionId] = {
        isCorrect,
        timestamp: now,
        attempts: existingHistory ? existingHistory.attempts + 1 : 1,
      }

      return newProgress
    })
  }

  /**
   * 获取分类进度
   */
  const getCategoryProgress = (categoryId: string): CategoryProgress => {
    return progress.categoryProgress[categoryId] || createInitialCategoryProgress()
  }

  /**
   * 收藏/取消收藏题目
   */
  const toggleBookmark = (categoryId: string, questionId: string) => {
    setProgress((prev) => {
      const newProgress = { ...prev }

      if (!newProgress.categoryProgress[categoryId]) {
        newProgress.categoryProgress[categoryId] = createInitialCategoryProgress()
      }

      const categoryProgress = newProgress.categoryProgress[categoryId]
      const bookmarkIndex = categoryProgress.bookmarked.indexOf(questionId)

      if (bookmarkIndex > -1) {
        categoryProgress.bookmarked.splice(bookmarkIndex, 1)
      } else {
        categoryProgress.bookmarked.push(questionId)
      }

      return newProgress
    })
  }

  /**
   * 检查题目是否已收藏
   */
  const isBookmarked = (categoryId: string, questionId: string): boolean => {
    const categoryProgress = progress.categoryProgress[categoryId]
    return categoryProgress?.bookmarked?.includes(questionId) || false
  }

  /**
   * 重置所有进度
   */
  const resetProgress = () => {
    setProgress(createInitialProgress())
  }

  /**
   * 重置分类进度
   */
  const resetCategoryProgress = (categoryId: string) => {
    setProgress((prev) => ({
      ...prev,
      categoryProgress: {
        ...prev.categoryProgress,
        [categoryId]: createInitialCategoryProgress(),
      },
    }))
  }

  /**
   * 计算正确率
   */
  const getAccuracy = (categoryId?: string): number => {
    if (categoryId) {
      const catProgress = getCategoryProgress(categoryId)
      if (catProgress.answered === 0) return 0
      return Math.round((catProgress.correct / catProgress.answered) * 100)
    }

    if (progress.totalAnswered === 0) return 0
    return Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
  }

  return {
    progress,
    updateQuestionResult,
    getCategoryProgress,
    toggleBookmark,
    isBookmarked,
    resetProgress,
    resetCategoryProgress,
    getAccuracy,
  }
}
