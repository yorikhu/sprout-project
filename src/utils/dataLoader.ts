import type { Question, QuestionsData, Category, CategoriesData } from '../types'
import categoriesJson from '../data/categories.json'

/**
 * 加载所有分类
 */
export async function loadCategories(): Promise<Category[]> {
  try {
    const data = categoriesJson as CategoriesData
    const categoriesWithCount = await Promise.all(
      data.categories.map(async (cat) => {
        try {
          const module = await import(`../data/questions/${cat.id}.json`)
          return {
            ...cat,
            questionCount: module.default.questions.length,
          }
        } catch {
          return { ...cat, questionCount: 0 }
        }
      })
    )
    return categoriesWithCount
  } catch (error) {
    console.error('Failed to load categories:', error)
    return []
  }
}

/**
 * 根据分类ID加载题目
 */
export async function loadQuestionsByCategory(categoryId: string): Promise<Question[]> {
  try {
    const module = await import(`../data/questions/${categoryId}.json`)
    const data = module.default as QuestionsData
    return data.questions
  } catch (error) {
    console.error(`Failed to load questions for category ${categoryId}:`, error)
    return []
  }
}

/**
 * 根据题目ID查找题目
 */
export async function findQuestionById(
  categoryId: string,
  questionId: string
): Promise<Question | null> {
  const questions = await loadQuestionsByCategory(categoryId)
  return questions.find((q) => q.id === questionId) || null
}

/**
 * 根据标签筛选题目
 */
export async function filterQuestionsByTags(
  categoryId: string,
  tags: string[]
): Promise<Question[]> {
  const questions = await loadQuestionsByCategory(categoryId)
  return questions.filter((q) => tags.some((tag) => q.tags.includes(tag)))
}

/**
 * 根据难度筛选题目
 */
export async function filterQuestionsByDifficulty(
  categoryId: string,
  difficulty: string
): Promise<Question[]> {
  const questions = await loadQuestionsByCategory(categoryId)
  return questions.filter((q) => q.difficulty === difficulty)
}

/**
 * 随机打乱数组（Fisher-Yates 洗牌算法）
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * 随机选择 N 个题目
 */
export async function getRandomQuestions(
  categoryId: string,
  count: number
): Promise<Question[]> {
  const questions = await loadQuestionsByCategory(categoryId)
  return shuffleArray(questions).slice(0, count)
}
