export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌱</span>
            <span className="text-gray-600">新芽计划</span>
          </div>

          <p className="text-gray-500 text-sm text-center">
            让每一颗新芽，都能成长为参天大树 🌳
          </p>

          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <a
              href="https://github.com/your-username/sprout-project"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-600 transition-colors"
            >
              GitHub
            </a>
            <span>•</span>
            <span>Made with ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
