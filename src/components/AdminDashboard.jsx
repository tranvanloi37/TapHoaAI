import { useState, useEffect } from 'react'
import { LogOut, Plus, Edit2, Trash2, Save, X, LayoutGrid, Package, Bot, Shield, FileText, Settings } from 'lucide-react'
import {
  getCategories,
  getProducts,
  addCategory,
  updateCategory,
  deleteCategory,
  addProduct,
  updateProduct,
  deleteProduct,
  getWarranty,
  saveWarranty,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  getSettings,
  saveSettings
} from '../utils/storage'
import { updateAdminCredentials, getAdminCredentials } from '../utils/security'


function AdminDashboard({ onLogout, onDataChange }) {
  const [activeTab, setActiveTab] = useState('categories')
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({})
  const [warrantyContent, setWarrantyContent] = useState('')
  const [docs, setDocs] = useState([])
  const [productSearch, setProductSearch] = useState('')
  const [productCategoryFilter, setProductCategoryFilter] = useState('all')
  const [productStatusFilter, setProductStatusFilter] = useState('all')
  const [productSort, setProductSort] = useState('newest')
  const [selectedProducts, setSelectedProducts] = useState([])
  const [settings, setSettings] = useState({ siteName: 'TapHoaAI', logo: '', adminSubtitle: 'Admin Panel' })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    setCategories(getCategories())
    setProducts(getProducts())
    setWarrantyContent(getWarranty())
    setDocs(getDocs())
    setSettings(getSettings())
    onDataChange()
  }


  const handleAddCategory = () => {
    setIsAdding(true)
    setFormData({ name: '', icon: '', color: '#0F2A6B' })
  }

  const handleAddProduct = () => {
    setIsAdding(true)
    setFormData({
      name: '',
      description: '',
      price: 0,
      stock: 0,
      category: categories[0]?.name || '',
      image: ''
    })
  }

  const handleSaveCategory = () => {
    if (editingItem) {
      updateCategory(editingItem.id, formData)
    } else {
      addCategory(formData)
    }
    setEditingItem(null)
    setIsAdding(false)
    setFormData({})
    loadData()
  }

  const handleSaveProduct = () => {
    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock)
    }
    if (editingItem) {
      updateProduct(editingItem.id, productData)
    } else {
      addProduct(productData)
    }
    setEditingItem(null)
    setIsAdding(false)
    setFormData({})
    loadData()
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData(item)
    setIsAdding(false)
  }

  const handleDelete = (id, type) => {
    if (window.confirm('Bạn có chắc muốn xóa?')) {
      if (type === 'category') {
        deleteCategory(id)
      } else {
        deleteProduct(id)
      }
      loadData()
    }
  }

  const handleCancel = () => {
    setEditingItem(null)
    setIsAdding(false)
    setFormData({})
  }

  const handleSaveWarranty = () => {
    saveWarranty(warrantyContent)
    onDataChange()
    alert('Đã lưu chính sách bảo hành!')
  }
  const handleAddDoc = () => {
    setIsAdding(true)
    setFormData({ title: '', description: '', content: '', tags: '' })
  }

  const handleSaveDoc = () => {
    if (editingItem) {
      updateDoc(editingItem.id, formData)
    } else {
      addDoc(formData)
    }
    setEditingItem(null)
    setIsAdding(false)
    setFormData({})
    loadData()
  }

  const handleDeleteDoc = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deleteDoc(id)
      loadData()
    }
  }
  const handleDeleteMultipleProducts = () => {
    if (selectedProducts.length === 0) {
      alert('Vui lòng chọn ít nhất 1 sản phẩm để xóa')
      return
    }
    if (window.confirm(`Bạn có chắc muốn xóa ${selectedProducts.length} sản phẩm?`)) {
      selectedProducts.forEach(id => deleteProduct(id))
      setSelectedProducts([])
      loadData()
    }
  }

  const handleSaveSettings = () => {
    saveSettings(settings)
    onDataChange()
    alert('Đã lưu cài đặt!')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-br from-navy-900 to-navy-800 text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center overflow-hidden">
              {settings.logo && (settings.logo.startsWith('http') || settings.logo.startsWith('data:image')) ? (
                <img src={settings.logo} alt={settings.siteName} className="w-full h-full object-cover" />
              ) : (
                <Bot className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <div className="font-bold text-lg">{settings.siteName}</div>
              <div className="text-xs text-gray-300">{settings.adminSubtitle}</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === 'categories'
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
          >
            <LayoutGrid className="w-5 h-5" />
            <span className="font-medium">Quản lý danh mục</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === 'products'
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
          >
            <Package className="w-5 h-5" />
            <span className="font-medium">Quản lý sản phẩm</span>

          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === 'docs'
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
          >
            <FileText className="w-5 h-5" />
            <span className="font-medium">Quản lý Docs</span>
          </button>

          <button
            onClick={() => setActiveTab('warranty')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === 'warranty'
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
          >
            <Shield className="w-5 h-5" />
            <span className="font-medium">Chính sách bảo hành</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === 'settings'
              ? 'bg-white/20 text-white shadow-lg'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
          >
            <Settings className="w-5 h-5" />
            <span className="font-medium">Cài đặt</span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">
                {activeTab === 'categories' ? 'Quản lý danh mục' : activeTab === 'products' ? 'Quản lý sản phẩm' : activeTab === 'docs' ? 'Quản lý Docs' : activeTab === 'settings' ? 'Cài đặt' : 'Chính sách bảo hành'}
              </h1>
            </div>

            <div className="p-6">
              {activeTab === 'categories' ? (
                <CategoryManager
                  categories={categories}
                  editingItem={editingItem}
                  isAdding={isAdding}
                  formData={formData}
                  setFormData={setFormData}
                  onAdd={handleAddCategory}
                  onEdit={handleEdit}
                  onDelete={(id) => handleDelete(id, 'category')}
                  onSave={handleSaveCategory}
                  onCancel={handleCancel}
                />
              ) : activeTab === 'products' ? (
                <ProductManager
                  products={products}
                  categories={categories}
                  editingItem={editingItem}
                  isAdding={isAdding}
                  formData={formData}
                  setFormData={setFormData}
                  onAdd={handleAddProduct}
                  onEdit={handleEdit}
                  onDelete={(id) => handleDelete(id, 'product')}
                  onSave={handleSaveProduct}
                  onCancel={handleCancel}
                  productSearch={productSearch}
                  setProductSearch={setProductSearch}
                  productCategoryFilter={productCategoryFilter}
                  setProductCategoryFilter={setProductCategoryFilter}
                  productStatusFilter={productStatusFilter}
                  setProductStatusFilter={setProductStatusFilter}
                  productSort={productSort}
                  setProductSort={setProductSort}
                  selectedProducts={selectedProducts}
                  setSelectedProducts={setSelectedProducts}
                  onDeleteMultiple={handleDeleteMultipleProducts}
                />

              ) : activeTab === 'docs' ? (
                <DocsManager
                  docs={docs}
                  editingItem={editingItem}
                  isAdding={isAdding}
                  formData={formData}
                  setFormData={setFormData}
                  onAdd={handleAddDoc}
                  onEdit={handleEdit}
                  onDelete={handleDeleteDoc}
                  onSave={handleSaveDoc}
                  onCancel={handleCancel}
                />
              ) : activeTab === 'settings' ? (
                <SettingsManager
                  settings={settings}
                  setSettings={setSettings}
                  onSave={handleSaveSettings}
                />
              ) : (

                <WarrantyManager
                  warrantyContent={warrantyContent}
                  setWarrantyContent={setWarrantyContent}
                  onSave={handleSaveWarranty}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function CategoryManager({
  categories,
  editingItem,
  isAdding,
  formData,
  setFormData,
  onAdd,
  onEdit,
  onDelete,
  onSave,
  onCancel
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Danh mục sản phẩm</h2>
        {!isAdding && !editingItem && (
          <button
            onClick={onAdd}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm danh mục</span>
          </button>
        )}
      </div>

      {(isAdding || editingItem) && (
        <div className="bg-gradient-to-br from-gray-50 to-cyan-50 p-6 rounded-xl mb-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">
            {isAdding ? 'Thêm danh mục mới' : 'Chỉnh sửa danh mục'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên danh mục
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="VD: Cursor"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon/Ảnh (emoji hoặc URL ảnh)
              </label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={formData.icon || ''}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                  placeholder="VD: ▶️ hoặc https://example.com/image.png"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setFormData({ ...formData, icon: reader.result })
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all text-sm"
                />
                {formData.icon && formData.icon.startsWith('http') && (
                  <div className="mt-2">
                    <img src={formData.icon} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
                  </div>
                )}
                {formData.icon && formData.icon.startsWith('data:image') && (
                  <div className="mt-2">
                    <img src={formData.icon} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Màu chính
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.color || '#0F2A6B'}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-16 h-10 border-2 border-gray-300 rounded-xl cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.color || '#0F2A6B'}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                  placeholder="#0F2A6B"
                />
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              <span>Lưu</span>
            </button>
            <button
              onClick={onCancel}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
            >
              <X className="w-4 h-4" />
              <span>Hủy</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="border-2 border-gray-200 rounded-xl p-4 flex items-center justify-between hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-center space-x-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl overflow-hidden"
                style={{ background: `linear-gradient(to bottom right, ${category.color || '#0F2A6B'}, ${category.color || '#0F2A6B'}dd)` }}
              >
                {category.icon && (category.icon.startsWith('http') || category.icon.startsWith('data:image')) ? (
                  <img src={category.icon} alt={category.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{category.icon}</span>
                )}
              </div>
              <div>
                <span className="font-semibold text-gray-900 block">{category.name}</span>
                <span className="text-xs text-gray-500">{category.color || '#0F2A6B'}</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(category)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(category.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductManager({
  products,
  categories,
  editingItem,
  isAdding,
  formData,
  setFormData,
  onAdd,
  onEdit,
  onDelete,
  onSave,
  onCancel,
  productSearch,
  setProductSearch,
  productCategoryFilter,
  setProductCategoryFilter,
  productStatusFilter,
  setProductStatusFilter,
  productSort,
  setProductSort,
  selectedProducts,
  setSelectedProducts,
  onDeleteMultiple
}) {
  // Filter và sort products
  let filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(productSearch.toLowerCase())
    const matchesCategory = productCategoryFilter === 'all' || product.category === productCategoryFilter
    const matchesStatus = productStatusFilter === 'all' || product.status === productStatusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  // Sort
  if (productSort === 'price_asc') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  } else if (productSort === 'price_desc') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  } else if (productSort === 'newest') {
    filteredProducts = [...filteredProducts].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
  }

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(filteredProducts.map(p => p.id))
    } else {
      setSelectedProducts([])
    }
  }

  const handleSelectOne = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(pid => pid !== id))
    } else {
      setSelectedProducts([...selectedProducts, id])
    }
  }

  const statusOptions = [
    { value: 'available', label: 'Còn hàng', color: 'bg-green-100 text-green-800' },
    { value: 'rare', label: 'Hàng hiếm', color: 'bg-amber-100 text-amber-800' },
    { value: 'out_of_stock', label: 'Hết hàng', color: 'bg-red-100 text-red-800' },
    { value: 'hidden', label: 'Ẩn', color: 'bg-gray-100 text-gray-800' }
  ]

  const getStatusLabel = (status) => {
    const option = statusOptions.find(opt => opt.value === status)
    return option ? option.label : status
  }

  const getStatusColor = (status) => {
    const option = statusOptions.find(opt => opt.value === status)
    return option ? option.color : 'bg-gray-100 text-gray-800'
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Sản phẩm</h2>
        <div className="flex gap-2">
          {selectedProducts.length > 0 && (
            <button
              onClick={onDeleteMultiple}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-200"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa {selectedProducts.length} sản phẩm</span>
            </button>
          )}
          {!isAdding && !editingItem && (
            <button
              onClick={onAdd}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm sản phẩm</span>
            </button>
          )}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={productSearch}
          onChange={(e) => setProductSearch(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        />
        <select
          value={productCategoryFilter}
          onChange={(e) => setProductCategoryFilter(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        >
          <option value="all">Tất cả danh mục</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.name}>{cat.name}</option>
          ))}
        </select>
        <select
          value={productStatusFilter}
          onChange={(e) => setProductStatusFilter(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        >
          <option value="all">Tất cả trạng thái</option>
          {statusOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <select
          value={productSort}
          onChange={(e) => setProductSort(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        >
          <option value="newest">Mới nhất</option>
          <option value="price_asc">Giá thấp → cao</option>
          <option value="price_desc">Giá cao → thấp</option>
        </select>
      </div>

      {(isAdding || editingItem) && (
        <div className="bg-gradient-to-br from-gray-50 to-cyan-50 p-6 rounded-xl mb-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">
            {isAdding ? 'Thêm sản phẩm mới' : 'Chỉnh sửa sản phẩm'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên sản phẩm
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả
              </label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                rows="3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giá (VNĐ)
              </label>
              <input
                type="number"
                value={formData.price || 0}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số lượng
              </label>
              <input
                type="number"
                value={formData.stock || 0}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Danh mục
              </label>
              <select
                value={formData.category || ''}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trạng thái
              </label>
              <select
                value={formData.status || 'available'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
              >
                {statusOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              <span>Lưu</span>
            </button>
            <button
              onClick={onCancel}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
            >
              <X className="w-4 h-4" />
              <span>Hủy</span>
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-gray-300"
                />
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Sản phẩm
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Danh mục
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Giá
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Số lượng
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map((product) => {
              const category = categories.find(cat => cat.name === product.category)
              const categoryIcon = category?.icon || '📦'

              return (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => handleSelectOne(product.id)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-navy-900 to-navy-700 rounded-xl flex items-center justify-center text-xl flex-shrink-0 overflow-hidden">
                      {categoryIcon && (categoryIcon.startsWith('http') || categoryIcon.startsWith('data:image')) ? (
                        <img src={categoryIcon} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{categoryIcon}</span>
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500 line-clamp-1">
                        {product.description}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex px-3 py-1 text-sm font-medium bg-cyan-50 text-cyan-700 rounded-full">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                  {new Intl.NumberFormat('vi-VN').format(product.price)}đ
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{product.stock}</td>
                <td className="px-6 py-4">
                  <select
                    value={product.status || 'available'}
                    onChange={(e) => {
                      const updatedProduct = { ...product, status: e.target.value }
                      onEdit(updatedProduct)
                      onSave()
                    }}
                    className={`px-3 py-1 text-sm font-medium rounded-full border-0 ${getStatusColor(product.status || 'available')}`}
                  >
                    {statusOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => onEdit(product)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(product.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl mt-4">
          <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">Không tìm thấy sản phẩm nào</p>
        </div>
      )}
    </div>
  )
}


function WarrantyManager({ warrantyContent, setWarrantyContent, onSave }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Nội dung chính sách bảo hành</h2>
        <p className="text-gray-600 text-sm">
          Nội dung này sẽ hiển thị khi khách hàng bấm nút "Chính sách bảo hành" trên sản phẩm.
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nội dung chính sách
        </label>
        <textarea
          value={warrantyContent}
          onChange={(e) => setWarrantyContent(e.target.value)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all font-mono text-sm"
          rows="20"
          placeholder="Nhập nội dung chính sách bảo hành..."
        />
        <p className="text-xs text-gray-500 mt-2">
          Hỗ trợ định dạng đơn giản: # cho tiêu đề lớn, ## cho tiêu đề nhỏ, - cho danh sách
        </p>
      </div>

      <button
        onClick={onSave}
        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
      >
        <Save className="w-5 h-5" />
        <span>Lưu chính sách</span>
      </button>
    </div>
  )
}
function DocsManager({
  docs,
  editingItem,
  isAdding,
  formData,
  setFormData,
  onAdd,
  onEdit,
  onDelete,
  onSave,
  onCancel
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Bài viết Docs</h2>
        {!isAdding && !editingItem && (
          <button
            onClick={onAdd}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm bài viết</span>
          </button>
        )}
      </div>

      {(isAdding || editingItem) && (
        <div className="bg-gradient-to-br from-gray-50 to-cyan-50 p-6 rounded-xl mb-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">
            {isAdding ? 'Thêm bài viết mới' : 'Chỉnh sửa bài viết'}
          </h3>
          <div className="space-y-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề
              </label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="VD: Hướng dẫn sử dụng Cursor Pro"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả ngắn
              </label>
              <input
                type="text"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="Mô tả ngắn gọn về bài viết"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nội dung
              </label>
              <textarea
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all font-mono text-sm"
                rows="10"
                placeholder="Nội dung chi tiết bài viết..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags (phân cách bằng dấu phẩy)
              </label>
              <input
                type="text"
                value={formData.tags || ''}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="VD: cursor, gpt, tutorial"
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              <span>Lưu</span>
            </button>
            <button
              onClick={onCancel}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
            >
              <X className="w-4 h-4" />
              <span>Hủy</span>
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {docs.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500">Chưa có bài viết nào</p>
          </div>
        ) : (
          docs.map((doc) => (
            <div
              key={doc.id}
              className="border-2 border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">{doc.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{doc.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{new Date(doc.createdAt).toLocaleDateString('vi-VN')}</span>
                    {doc.tags && <span className="text-cyan-600">#{doc.tags}</span>}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(doc)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(doc.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function SettingsManager({ settings, setSettings, onSave }) {
  const [adminUsername, setAdminUsername] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState('')

  useEffect(() => {
    const creds = getAdminCredentials()
    setAdminUsername(creds.username)
  }, [])

  const handleChangePassword = () => {
    setPasswordError('')
    setPasswordSuccess('')

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Vui lòng điền đầy đủ thông tin')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Mật khẩu mới không khớp')
      return
    }

    if (newPassword.length < 6) {
      setPasswordError('Mật khẩu mới phải có ít nhất 6 ký tự')
      return
    }

    // Verify current password
    const creds = getAdminCredentials()
    const { hashPassword } = require('../utils/security')
    if (hashPassword(currentPassword) !== creds.passwordHash) {
      setPasswordError('Mật khẩu hiện tại không đúng')
      return
    }

    // Update password
    updateAdminCredentials(adminUsername, newPassword)
    setPasswordSuccess('Đã đổi mật khẩu thành công!')
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Cài đặt chung</h2>
        <p className="text-gray-600 text-sm">
          Tùy chỉnh thông tin và giao diện của hệ thống.
        </p>
      </div>

      <div className="space-y-8">
        {/* Website Settings */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin website</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên website
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="VD: TapHoaAI"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phụ đề Admin
              </label>
              <input
                type="text"
                value={settings.adminSubtitle}
                onChange={(e) => setSettings({ ...settings, adminSubtitle: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="VD: Admin Panel"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo (URL hoặc chọn file)
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  value={settings.logo}
                  onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                  placeholder="https://example.com/logo.png"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const reader = new FileReader()
                      reader.onloadend = () => {
                        setSettings({ ...settings, logo: reader.result })
                      }
                      reader.readAsDataURL(file)
                    }
                  }}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all text-sm"
                />
                {settings.logo && (
                  <div className="mt-3 p-4 bg-white rounded-xl">
                    <p className="text-sm text-gray-600 mb-2">Preview:</p>
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center overflow-hidden">
                      {settings.logo && (settings.logo.startsWith('http') || settings.logo.startsWith('data:image')) ? (
                        <img src={settings.logo} alt="Logo preview" className="w-full h-full object-cover" />
                      ) : (
                        <Bot className="w-8 h-8 text-white" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
            >
              <Save className="w-5 h-5" />
              <span>Lưu cài đặt website</span>
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-red-50 p-6 rounded-xl border-2 border-red-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Bảo mật tài khoản</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên đăng nhập
              </label>
              <input
                type="text"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mật khẩu hiện tại
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mật khẩu mới
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Xác nhận mật khẩu mới
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            {passwordError && (
              <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm">
                {passwordError}
              </div>
            )}

            {passwordSuccess && (
              <div className="bg-green-100 border border-green-300 text-green-700 px-4 py-3 rounded-xl text-sm">
                {passwordSuccess}
              </div>
            )}

            <button
              onClick={handleChangePassword}
              className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 hover:shadow-lg transition-all duration-200 font-semibold"
            >
              <Shield className="w-5 h-5" />
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


export default AdminDashboard
