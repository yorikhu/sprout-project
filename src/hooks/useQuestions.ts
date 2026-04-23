import { useState, useEffect } from 'react'
import { loadQuestionsByCategory, shuffleArray } from '../utils/dataLoader'
import type { Question, PracticeMode } from '../types'

interface UseQuestionsOptions {
  categoryId: string
  mode: PracticeMode
  wrongQuestionIds?: string[]
  bookmarkedQuestionIds?: string[]
}

/**
 * 题目管理 Hook
 */
export function useQuestions({
  categoryId,
  mode,
  wrongQuestionIds = [],
  bookmarkedQuestionIds = [],
}: UseQuestionsOptions) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const loadQuestions = async () => {
      setLoading(true)
      try {
        let allQuestions = await loadQuestionsByCategory(categoryId)

        // 根据模式筛选题目
        switch (mode) {
          case 'random':
            allQuestions = shuffleArray(allQuestions)
            break
          case 'wrong':
            allQuestions = allQuestions.filter((q) => wrongQuestionIds.includes(q.id))
            break
          case 'bookmarked':
            allQuestions = allQuestions.filter((q) => bookmarkedQuestionIds.includes(q.id))
            break
          case 'sequential':
          default:
            // 保持原顺序
            break
        }

        setQuestions(allQuestions)
        setCurrentIndex(0)
      } catch (error) {
        console.error('Failed to load questions:', error)
      } finally {
        setLoading(false)
      }
    }

    loadQuestions()
  }, [categoryId, mode, wrongQuestionIds, bookmarkedQuestionIds])

  const currentQuestion = questions[currentIndex] || null
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < questions.length - 1

  const goNext = () => {
    if (hasNext) {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const goPrev = () => {
    if (hasPrev) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  const goToIndex = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index)
    }
  }

  return {
    questions,
    currentQuestion,
    currentIndex,
    loading,
    hasPrev,
    hasNext,
    totalQuestions: questions.length,
    goNext,
    goPrev,
    goToIndex,
  }
}
