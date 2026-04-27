import { ArrowRight, MessageCircle, Sparkles, Zap, Shield } from 'lucide-react'

function Hero() {
  const handleContactZalo = () => {
    window.open('https://zalo.me/0394990905', '_blank')
  }

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative bg-gradient-to-br from-gray-50 via-white to-cyan-50 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-cyan-50 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Tài khoản AI chính hãng, giá tốt nhất</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Tạp hóa tài khoản AI{' '}
              <span className="bg-gradient-to-r from-navy-900 via-navy-700 to-cyan-500 bg-clip-text text-transparent">
                giá tốt
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              ChatGPT, Claude, Cursor, Canva, CapCut, Grok… có sẵn, hỗ trợ nhanh qua Zalo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToProducts}
                className="group flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
              >
                <span>Xem sản phẩm</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleContactZalo}
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-white border-2 border-navy-900 text-navy-900 rounded-xl hover:bg-navy-50 transition-all duration-300 font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Liên hệ Zalo</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Zap className="w-5 h-5 text-cyan-500" />
                <span className="text-sm font-medium">Giao hàng nhanh</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Shield className="w-5 h-5 text-cyan-500" />
                <span className="text-sm font-medium">Bảo hành uy tín</span>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative z-10">
              <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6 transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">AI Premium</div>
                    <div className="text-sm text-gray-500">Tài khoản chính hãng</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">ChatGPT Plus</span>
                    <span className="font-semibold text-navy-900">80.000đ</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Claude Pro</span>
                    <span className="font-semibold text-navy-900">139.000đ</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Cursor Pro</span>
                    <span className="font-semibold text-navy-900">11.000đ</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                  Mua ngay
                </button>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-navy-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
