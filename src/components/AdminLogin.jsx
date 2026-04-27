import { useState, useEffect } from 'react'
import { X, AlertTriangle } from 'lucide-react'
import { verifyAdminLogin, createSession, checkLoginAttempts, recordFailedLogin, clearLoginAttempts } from '../utils/security'

function AdminLogin({ onLogin, onClose }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLocked, setIsLocked] = useState(false)
  const [lockoutTime, setLockoutTime] = useState(0)
  const [remainingAttempts, setRemainingAttempts] = useState(5)

  useEffect(() => {
    const checkAttempts = checkLoginAttempts()
    if (!checkAttempts.allowed) {
      setIsLocked(true)
      setLockoutTime(checkAttempts.timeLeft)
    } else {
      setRemainingAttempts(checkAttempts.remaining)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Check if locked out
    const attemptCheck = checkLoginAttempts()
    if (!attemptCheck.allowed) {
      setIsLocked(true)
      setLockoutTime(attemptCheck.timeLeft)
      setError(`Tài khoản bị khóa. Vui lòng thử lại sau ${attemptCheck.timeLeft} phút.`)
      return
    }

    // Verify credentials
    if (verifyAdminLogin(username, password)) {
      createSession()
      clearLoginAttempts()
      onLogin()
    } else {
      recordFailedLogin()
      const newCheck = checkLoginAttempts()
      setRemainingAttempts(newCheck.remaining)

      if (!newCheck.allowed) {
        setIsLocked(true)
        setLockoutTime(newCheck.timeLeft)
        setError(`Quá nhiều lần đăng nhập sai. Tài khoản bị khóa ${newCheck.timeLeft} phút.`)
      } else {
        setError(`Tên đăng nhập hoặc mật khẩu không đúng. Còn ${newCheck.remaining} lần thử.`)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-navy-900 rounded-lg flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            T
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Đăng nhập Admin</h2>
          <p className="text-gray-500 mt-2">Quản trị TapHoaAI</p>
        </div>

        {isLocked && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-start space-x-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold">Tài khoản bị khóa tạm thời</p>
              <p>Vui lòng thử lại sau {lockoutTime} phút</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tên đăng nhập
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLocked}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              placeholder="admin"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLocked}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          {!isLocked && remainingAttempts < 5 && (
            <div className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg text-sm">
              Còn {remainingAttempts} lần thử
            </div>
          )}

          <button
            type="submit"
            disabled={isLocked}
            className="w-full bg-navy-900 text-white py-2 rounded-lg hover:bg-navy-800 transition font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
