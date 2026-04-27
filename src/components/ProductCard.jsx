import { Package, Shield } from 'lucide-react'

function ProductCard({ product, categoryColor = '#0F2A6B', categoryIcon = '📦', onWarrantyClick }) {
  const handleBuyNow = () => {
    window.open('https://zalo.me/0394990905', '_blank')
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price)
  }

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
      <div className="flex items-start space-x-4 mb-4">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden"
          style={{ background: `linear-gradient(to bottom right, ${categoryColor}, ${categoryColor}dd)` }}
        >
          {categoryIcon && (categoryIcon.startsWith('http') || categoryIcon.startsWith('data:image')) ? (
            <img src={categoryIcon} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span>{categoryIcon}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 text-lg group-hover:text-navy-900 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center space-x-1 bg-cyan-50 text-cyan-700 px-2 py-1 rounded-md text-xs font-medium">
              <Package className="w-3 h-3" />
              <span>Còn {product.stock}</span>
            </div>
            {(product.status === 'rare') && (
              <span className="inline-flex px-2 py-1 bg-amber-50 text-amber-700 rounded-md text-xs font-medium">
                Hàng hiếm
              </span>
            )}
            {(product.status === 'available' || product.status === 'active') && product.stock > 0 && (
              <span className="inline-flex px-2 py-1 bg-green-50 text-green-700 rounded-md text-xs font-medium">
                Còn hàng
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
        {product.description}
      </p>

      <div className="mb-4 pt-2 border-t border-gray-100">
        <div className="text-3xl font-bold bg-gradient-to-r from-navy-900 to-navy-700 bg-clip-text text-transparent mb-1">
          {formatPrice(product.price)}
        </div>
      </div>

      <div className="flex gap-2 mt-auto">
        <button
          onClick={onWarrantyClick}
          className="flex items-center justify-center space-x-1 px-3 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 hover:border-navy-300 transition-all duration-200"
          title="Chính sách bảo hành"
        >
          <Shield className="w-4 h-4 text-gray-600" />
        </button>
        <button
          onClick={handleBuyNow}
          disabled={product.status === 'out_of_stock'}
          className={`flex-1 px-4 py-3 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-200 text-sm font-semibold ${
            product.status === 'out_of_stock' ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          style={{ background: `linear-gradient(to right, ${categoryColor}, ${categoryColor}dd)` }}
        >
          {product.status === 'out_of_stock' ? 'Hết hàng' : 'Mua ngay'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
