import { useState } from 'react'
import ProductCard from './ProductCard'
import { Search } from 'lucide-react'

function ProductGrid({ products, selectedCategory, categories, onWarrantyClick }) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Tất cả' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const isVisible = product.status !== 'hidden'
    return matchesCategory && matchesSearch && isVisible
  })

  const getCategoryColor = (categoryName) => {
    const category = categories.find(cat => cat.name === categoryName)
    return category?.color || '#0F2A6B'
  }

  const getCategoryIcon = (categoryName) => {
    const category = categories.find(cat => cat.name === categoryName)
    return category?.icon || '📦'
  }

  return (
    <div id="products" className="scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {selectedCategory === 'Tất cả' ? 'Sản phẩm nổi bật' : `Sản phẩm ${selectedCategory}`}
          </h2>
          <p className="text-gray-500">
            {filteredProducts.length} sản phẩm
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all duration-200"
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào</p>
          <p className="text-gray-400 text-sm mt-2">Thử tìm kiếm với từ khóa khác</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryColor={getCategoryColor(product.category)}
              categoryIcon={getCategoryIcon(product.category)}
              onWarrantyClick={onWarrantyClick}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGrid
