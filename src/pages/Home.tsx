import { useEffect, useState } from 'react'
import CategoryCard from '../components/CategoryCard'
import type { Category, CategoriesData } from '../types'
import categoriesData from '../data/categories.json'

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 模拟数据加载
    const loadData = async () => {
      try {
        const data = categoriesData as CategoriesData
        // 更新题目数量（这里从实际的题目文件中获取）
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
        setCategories(categoriesWithCount)
      } catch (error) {
        console.error('Failed to load categories:', error)
        setCategories((categoriesData as CategoriesData).categories)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12 animate-slide-up">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">选择技术栈</h1>
        <p className="text-lg text-gray-600">
          选择你想要学习的领域，开始你的刷题之旅 🚀
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="inline-flex items-center space-x-8 bg-white rounded-2xl shadow-md px-8 py-6">
          <div>
            <div className="text-3xl font-bold text-green-600">4</div>
            <div className="text-sm text-gray-600">技术分类</div>
          </div>
          <div className="w-px h-12 bg-gray-200"></div>
          <div>
            <div className="text-3xl font-bold text-blue-600">
              {categories.reduce((sum, cat) => sum + cat.questionCount, 0)}
            </div>
            <div className="text-sm text-gray-600">精选题目</div>
          </div>
          <div className="w-px h-12 bg-gray-200"></div>
          <div>
            <div className="text-3xl font-bold text-purple-600">免费</div>
            <div className="text-sm text-gray-600">完全开源</div>
          </div>
        </div>
      </div>
    </div>
  )
}
