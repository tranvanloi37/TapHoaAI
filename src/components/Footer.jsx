import { Bot, MessageCircle, Mail } from 'lucide-react'

function Footer() {
  const handleZaloClick = () => {
    window.open('https://zalo.me/0394990905', '_blank')
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-navy-900 to-navy-800 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">TapHoaAI</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Tài khoản AI giá tốt, hỗ trợ nhanh. Uy tín - Chất lượng - Bảo hành.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Danh mục</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">ChatGPT Plus</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Claude Pro</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Cursor Pro</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Canva Pro</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">CapCut Pro</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Grok Premium</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Liên hệ</h3>
            <div className="space-y-3">
              <button
                onClick={handleZaloClick}
                className="flex items-center space-x-3 text-gray-300 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Zalo</div>
                  <div className="font-medium">0394990905</div>
                </div>
              </button>
              <div className="flex items-center space-x-3 text-gray-300">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Email</div>
                  <div className="font-medium">support@taphoaai.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 TapHoaAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
