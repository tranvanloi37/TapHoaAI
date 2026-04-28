const CATEGORIES_KEY = 'taphoaai_categories'
const PRODUCTS_KEY = 'taphoaai_products'
const DOCS_KEY = 'taphoaai_docs'
const WARRANTY_KEY = 'taphoaai_warranty'
const SETTINGS_KEY = 'taphoaai_settings'

const initialCategories = [
  { id: 1, name: 'CapCut', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/CapCut_Icon.png', color: '#1a1a1a' },
  { id: 2, name: 'Cursor', icon: 'https://cursor.sh/brand/icon.svg', color: '#0F2A6B' },
  { id: 3, name: 'GPT', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', color: '#10a37f' },
  { id: 4, name: 'Canva', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg', color: '#7d2ae8' },
  { id: 5, name: 'Grok', icon: 'https://grok.x.ai/favicon.ico', color: '#2c2c2c' },
  { id: 6, name: 'Gemini', icon: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg', color: '#4285f4' },
]

const initialProducts = [
  {
    id: 1,
    name: 'Cursor Pro 100 request/ngày - 1 ngày',
    description: 'Gói Cursor Pro 1 ngày, mỗi ngày 100 request. Phù hợp dùng thử hoặc nhu cầu ngắn hạn.',
    price: 11000,
    stock: 5,
    category: 'Cursor',
    image: '▶️',
    status: 'active',
    createdAt: Date.now()
  },
  {
    id: 2,
    name: 'Cursor Pro 100 request/ngày - 7 ngày',
    description: 'Gói Cursor Pro 7 ngày, mỗi ngày 100 request. Tiết kiệm hơn so với gói ngày.',
    price: 32000,
    stock: 5,
    category: 'Cursor',
    image: '▶️',
    status: 'active',
    createdAt: Date.now()
  },
  {
    id: 3,
    name: 'Cursor Pro 1200 request - 7 ngày',
    description: 'Gói Cursor Pro 7 ngày, có 1200 request trong 7 ngày. Cân bằng giữa giá và hiệu năng.',
    price: 66000,
    stock: 5,
    category: 'Cursor',
    image: '▶️',
    status: 'active',
    createdAt: Date.now()
  },
  {
    id: 4,
    name: 'ChatGPT Plus 1 tháng',
    description: 'Tài khoản ChatGPT Plus 1 tháng. Truy cập GPT-4 không giới hạn.',
    price: 80000,
    stock: 10,
    category: 'GPT',
    image: '🤖',
    status: 'active',
    createdAt: Date.now()
  },
  {
    id: 5,
    name: 'Claude Pro 1 tháng',
    description: 'Tài khoản Claude Pro 1 tháng. AI mạnh mẽ từ Anthropic.',
    price: 139000,
    stock: 10,
    category: 'GPT',
    image: '🤖',
    status: 'active',
    createdAt: Date.now()
  },
]

const initialDocs = []

const initialWarranty = 'Chính sách bảo hành\n\n1. Thời gian bảo hành\n- Tất cả sản phẩm được bảo hành trong suốt thời gian sử dụng đã mua.\n- Hỗ trợ kỹ thuật 24/7 qua Zalo.\n\n2. Điều kiện bảo hành\n- Tài khoản bị lỗi do nhà cung cấp.\n- Không thể đăng nhập sau khi mua.\n\n3. Liên hệ bảo hành\n- Zalo: 0394990905'

export const initializeData = () => {
  const existingCategories = localStorage.getItem(CATEGORIES_KEY)
  const existingProducts = localStorage.getItem(PRODUCTS_KEY)

  if (!existingCategories) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(initialCategories))
  } else {
    const categories = JSON.parse(existingCategories)
    const updated = categories.map(cat => {
      if (!cat.color) {
        const defaultCat = initialCategories.find(c => c.name === cat.name)
        return { ...cat, color: defaultCat?.color || '#0F2A6B' }
      }
      return cat
    })
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated))
  }

  if (!existingProducts) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initialProducts))
  } else {
    const products = JSON.parse(existingProducts)
    const updated = products.map(prod => {
      let status = prod.status || 'available'
      if (status === 'active') {
        status = 'available'
      }
      return {
        ...prod,
        status: status,
        createdAt: prod.createdAt || Date.now()
      }
    })
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(updated))
  }

  if (!localStorage.getItem(DOCS_KEY)) {
    localStorage.setItem(DOCS_KEY, JSON.stringify(initialDocs))
  }

  if (!localStorage.getItem(WARRANTY_KEY)) {
    localStorage.setItem(WARRANTY_KEY, initialWarranty)
  }
}

export const getCategories = () => {
  const data = localStorage.getItem(CATEGORIES_KEY)
  return data ? JSON.parse(data) : []
}

export const getProducts = () => {
  const data = localStorage.getItem(PRODUCTS_KEY)
  return data ? JSON.parse(data) : []
}

export const saveCategories = (categories) => {
  localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
}

export const saveProducts = (products) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
}

export const addCategory = (category) => {
  const categories = getCategories()
  const newCategory = { ...category, id: Date.now() }
  categories.push(newCategory)
  saveCategories(categories)
  return newCategory
}

export const updateCategory = (id, updatedCategory) => {
  const categories = getCategories()
  const index = categories.findIndex(c => c.id === id)
  if (index !== -1) {
    categories[index] = { ...categories[index], ...updatedCategory }
    saveCategories(categories)
  }
}

export const deleteCategory = (id) => {
  const categories = getCategories().filter(c => c.id !== id)
  saveCategories(categories)
}

export const addProduct = (product) => {
  const products = getProducts()
  const newProduct = {
    ...product,
    id: Date.now(),
    status: product.status || 'active',
    createdAt: Date.now()
  }
  products.push(newProduct)
  saveProducts(products)
  return newProduct
}

export const updateProduct = (id, updatedProduct) => {
  const products = getProducts()
  const index = products.findIndex(p => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedProduct }
    saveProducts(products)
  }
}

export const deleteProduct = (id) => {
  const products = getProducts().filter(p => p.id !== id)
  saveProducts(products)
}

export const getDocs = () => {
  const data = localStorage.getItem(DOCS_KEY)
  return data ? JSON.parse(data) : []
}

export const saveDocs = (docs) => {
  localStorage.setItem(DOCS_KEY, JSON.stringify(docs))
}

export const addDoc = (doc) => {
  const docs = getDocs()
  const newDoc = { ...doc, id: Date.now(), createdAt: Date.now() }
  docs.push(newDoc)
  saveDocs(docs)
  return newDoc
}

export const updateDoc = (id, updatedDoc) => {
  const docs = getDocs()
  const index = docs.findIndex(d => d.id === id)
  if (index !== -1) {
    docs[index] = { ...docs[index], ...updatedDoc }
    saveDocs(docs)
  }
}

export const deleteDoc = (id) => {
  const docs = getDocs().filter(d => d.id !== id)
  saveDocs(docs)
}

export const getWarranty = () => {
  return localStorage.getItem(WARRANTY_KEY) || initialWarranty
}

export const saveWarranty = (content) => {
  localStorage.setItem(WARRANTY_KEY, content)
}

// Settings functions
const defaultSettings = {
  siteName: 'TapHoaAI',
  logo: '', // URL hoặc base64
  adminSubtitle: 'Admin Panel'
}

export const getSettings = () => {
  const settings = localStorage.getItem(SETTINGS_KEY)
  return settings ? JSON.parse(settings) : defaultSettings
}

export const saveSettings = (settings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}
