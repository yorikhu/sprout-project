import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">🌱</span>
            <div>
              <h1 className="text-xl font-bold text-gray-800">新芽计划</h1>
              <p className="text-xs text-gray-500">让知识茁壮成长</p>
            </div>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-green-600 transition-colors font-medium"
            >
              题库
            </Link>
            <Link
              to="/stats"
              className="text-gray-600 hover:text-green-600 transition-colors font-medium"
            >
              学习统计
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
