// Simple encryption/decryption utilities
const SECRET_KEY = 'taphoaai-secret-key-2024'

export const encrypt = (text) => {
  try {
    return btoa(encodeURIComponent(text))
  } catch (e) {
    return text
  }
}

export const decrypt = (encrypted) => {
  try {
    return decodeURIComponent(atob(encrypted))
  } catch (e) {
    return encrypted
  }
}

// Hash password (simple implementation)
export const hashPassword = (password) => {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return hash.toString(36)
}

// Session management
const SESSION_KEY = 'taphoaai_session'
const SESSION_TIMEOUT = 30 * 60 * 1000 // 30 minutes

export const createSession = () => {
  const session = {
    token: Math.random().toString(36).substring(2),
    timestamp: Date.now()
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export const validateSession = () => {
  const sessionData = localStorage.getItem(SESSION_KEY)
  if (!sessionData) return false

  try {
    const session = JSON.parse(sessionData)
    const now = Date.now()

    if (now - session.timestamp > SESSION_TIMEOUT) {
      clearSession()
      return false
    }

    // Update timestamp on activity
    session.timestamp = now
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return true
  } catch (e) {
    return false
  }
}

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY)
}

// Rate limiting for login attempts
const LOGIN_ATTEMPTS_KEY = 'taphoaai_login_attempts'
const MAX_ATTEMPTS = 5
const LOCKOUT_TIME = 15 * 60 * 1000 // 15 minutes

export const checkLoginAttempts = () => {
  const attemptsData = localStorage.getItem(LOGIN_ATTEMPTS_KEY)
  if (!attemptsData) return { allowed: true, remaining: MAX_ATTEMPTS }

  try {
    const attempts = JSON.parse(attemptsData)
    const now = Date.now()

    // Reset if lockout time has passed
    if (now - attempts.timestamp > LOCKOUT_TIME) {
      localStorage.removeItem(LOGIN_ATTEMPTS_KEY)
      return { allowed: true, remaining: MAX_ATTEMPTS }
    }

    if (attempts.count >= MAX_ATTEMPTS) {
      const timeLeft = Math.ceil((LOCKOUT_TIME - (now - attempts.timestamp)) / 1000 / 60)
      return { allowed: false, remaining: 0, timeLeft }
    }

    return { allowed: true, remaining: MAX_ATTEMPTS - attempts.count }
  } catch (e) {
    return { allowed: true, remaining: MAX_ATTEMPTS }
  }
}

export const recordFailedLogin = () => {
  const attemptsData = localStorage.getItem(LOGIN_ATTEMPTS_KEY)
  let attempts = { count: 0, timestamp: Date.now() }

  if (attemptsData) {
    try {
      attempts = JSON.parse(attemptsData)
      attempts.count++
      attempts.timestamp = Date.now()
    } catch (e) {
      attempts = { count: 1, timestamp: Date.now() }
    }
  } else {
    attempts = { count: 1, timestamp: Date.now() }
  }

  localStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts))
}

export const clearLoginAttempts = () => {
  localStorage.removeItem(LOGIN_ATTEMPTS_KEY)
}

// Admin credentials management
const ADMIN_CREDS_KEY = 'taphoaai_admin_creds'

export const getAdminCredentials = () => {
  const credsData = localStorage.getItem(ADMIN_CREDS_KEY)
  if (!credsData) {
    // Default credentials
    return {
      username: 'admin',
      passwordHash: hashPassword('admin123')
    }
  }

  try {
    return JSON.parse(decrypt(credsData))
  } catch (e) {
    return {
      username: 'admin',
      passwordHash: hashPassword('admin123')
    }
  }
}

export const updateAdminCredentials = (username, password) => {
  const creds = {
    username,
    passwordHash: hashPassword(password)
  }
  localStorage.setItem(ADMIN_CREDS_KEY, encrypt(JSON.stringify(creds)))
}

export const verifyAdminLogin = (username, password) => {
  const creds = getAdminCredentials()
  return username === creds.username && hashPassword(password) === creds.passwordHash
}
