import { User, Bot } from 'lucide-react'

function Header({ onLoginClick, settings = { siteName: 'TapHoaAI', logo: '' } }) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 overflow-hidden">
                {settings.logo && (settings.logo.startsWith('http') || settings.logo.startsWith('data:image')) ? (
                  <img src={settings.logo} alt={settings.siteName} className="w-full h-full object-cover" />
                ) : (
                  <Bot className="w-6 h-6" />
                )}
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-navy-900 to-navy-700 bg-clip-text text-transparent">
                {settings.siteName}
              </span>
            </div>

            <nav className="hidden md:flex space-x-1">
              <a href="#products" className="px-4 py-2 text-gray-700 hover:text-navy-900 hover:bg-gray-50 rounded-lg font-medium transition-all duration-200">
                Sản phẩm
              </a>
              <a href="https://zalo.me/0394990905" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-gray-700 hover:text-navy-900 hover:bg-gray-50 rounded-lg font-medium transition-all duration-200">
                Hỗ trợ
              </a>
              <a href="#docs" className="px-4 py-2 text-gray-700 hover:text-navy-900 hover:bg-gray-50 rounded-lg font-medium transition-all duration-200">
                Docs
              </a>
            </nav>
          </div>

          <div className="flex items-center">
            <button
              onClick={onLoginClick}
              className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Đăng nhập</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
