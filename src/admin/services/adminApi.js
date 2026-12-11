import { API_URL, ApiError, fetchSiteSettings, request } from '../../lib/api'
import { getToken, clearToken, UNAUTHORIZED_EVENT } from './auth'

// Authenticated request: attaches the admin token and signals logout on 401.
async function authRequest(path, options = {}) {
  try {
    return await request(path, { ...options, token: getToken() })
  } catch (err) {
    if (err.status === 401) {
      clearToken()
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
    }
    throw err
  }
}

// Auth
export const adminLogin = (email, password) =>
  request('/auth/login', { method: 'POST', body: { email, password } })
export const fetchMe = () => authRequest('/auth/me')
export const changePassword = (currentPassword, newPassword) =>
  authRequest('/auth/password', { method: 'PATCH', body: { currentPassword, newPassword } })

// Enquiries
export const fetchContacts = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null))
  return authRequest(`/contacts?${qs}`)
}
export const fetchContactStats = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null))
  return authRequest(`/contacts/stats?${qs}`)
}
export const updateContact = (id, updates) =>
  authRequest(`/contacts/${id}`, { method: 'PATCH', body: updates })
export const deleteContact = (id) => authRequest(`/contacts/${id}`, { method: 'DELETE' })

// Site settings / Hero video & product hero media
export const fetchAdminSiteSettings = () => fetchSiteSettings()
export const resetHeroVideo = () =>
  authRequest('/site-settings/hero-video', { method: 'DELETE' })
export const resetProductHero = (modelId) =>
  authRequest(`/site-settings/product-heroes/${encodeURIComponent(modelId)}`, { method: 'DELETE' })

export function uploadMediaFile(
  path,
  file,
  { defaultName = 'file', defaultType = 'application/octet-stream', onProgress } = {}
) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${API_URL}${path}`)
    const token = getToken()
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    xhr.setRequestHeader('Content-Type', file.type || defaultType)
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name || defaultName))

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }

    xhr.onload = () => {
      let data = {}
      try { data = JSON.parse(xhr.responseText || '{}') } catch { /* non-json response */ }

      if (xhr.status === 401) {
        clearToken()
        window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data)
      } else {
        reject(new ApiError(data.message || 'Upload failed', xhr.status, data))
      }
    }

    xhr.onerror = () => reject(new ApiError('Unable to reach the server. Please try again.', 0))
    xhr.send(file)
  })
}

export const uploadHeroVideo = (file, onProgress) =>
  uploadMediaFile('/site-settings/hero-video/upload', file, {
    defaultName: 'hero.mp4',
    defaultType: 'video/mp4',
    onProgress,
  })

export const uploadProductHero = (modelId, file, onProgress) =>
  uploadMediaFile(`/site-settings/product-heroes/${encodeURIComponent(modelId)}/upload`, file, {
    defaultName: `${modelId}`,
    defaultType: file?.type || 'application/octet-stream',
    onProgress,
  })
