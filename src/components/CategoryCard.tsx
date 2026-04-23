import { Link } from 'react-router-dom'
import type { Category } from '../types'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/category/${category.id}`}
      className="card p-6 block hover:-translate-y-1 transition-transform duration-200 animate-fade-in"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-4xl">{category.icon}</span>
        <span
          className={`px-3 py-1 text-xs font-medium text-white rounded-full bg-gradient-to-r ${category.color}`}
        >
          {category.difficulty}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{category.description}</p>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">
          <span className="font-semibold text-green-600">{category.questionCount}</span> 道题目
        </span>
        <span className="text-green-600 font-medium group-hover:translate-x-1 transition-transform">
          开始学习 →
        </span>
      </div>
    </Link>
  )
}
