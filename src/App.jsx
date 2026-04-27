import { useState, useEffect } from 'react'
import Header from './components/Header'
import CategoryList from './components/CategoryList'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import WarrantyModal from './components/WarrantyModal'
import { initializeData, getCategories, getProducts, getWarranty, getSettings } from './utils/storage'
import { validateSession, clearSession } from './utils/security'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [showWarrantyModal, setShowWarrantyModal] = useState(false)
  const [warrantyContent, setWarrantyContent] = useState('')
  const [settings, setSettings] = useState({ siteName: 'TapHoaAI', logo: '', adminSubtitle: 'Admin Panel' })

  useEffect(() => {
    initializeData()
    loadData()
  }, [])

  // Check session validity every minute
  useEffect(() => {
    if (isAdminLoggedIn) {
      const interval = setInterval(() => {
        if (!validateSession()) {
          alert('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.')
          handleAdminLogout()
        }
      }, 60000) // Check every minute

      return () => clearInterval(interval)
    }
  }, [isAdminLoggedIn])

  const loadData = () => {
    setCategories(getCategories())
    setProducts(getProducts())
    setWarrantyContent(getWarranty())
    setSettings(getSettings())
  }

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true)
    setShowAdminLogin(false)
  }

  const handleAdminLogout = () => {
    clearSession()
    setIsAdminLoggedIn(false)
  }

  const handleWarrantyClick = () => {
    setShowWarrantyModal(true)
  }

  if (showAdminLogin && !isAdminLoggedIn) {
    return <AdminLogin onLogin={handleAdminLogin} onClose={() => setShowAdminLogin(false)} />
  }

  if (isAdminLoggedIn) {
    return <AdminDashboard onLogout={handleAdminLogout} onDataChange={loadData} />
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onLoginClick={() => setShowAdminLogin(true)} settings={settings} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          categories={categories}
          onWarrantyClick={handleWarrantyClick}
        />
      </main>

      <Footer />

      <WarrantyModal
        isOpen={showWarrantyModal}
        onClose={() => setShowWarrantyModal(false)}
        content={warrantyContent}
      />
    </div>
  )
}

export default App
