import { useEffect, useState } from 'react'
import { fetchSiteSettings, resolveMediaUrl } from './api'

/**
 * Loads an admin-configured hero image override for `modelId`.
 * Returns `[customHeroUrl, clearCustomHeroUrl]`, falling back to '' if none
 * is set or if the image fails to load.
 */
export function useProductHeroImage(modelId) {
  const [override, setOverride] = useState({ modelId: '', url: '' })

  useEffect(() => {
    if (!modelId) return
    let cancelled = false
    fetchSiteSettings()
      .then(({ productHeroImages }) => {
        if (cancelled) return
        const entry = productHeroImages?.[modelId]
        const url = entry?.source === 'upload' && entry?.url ? resolveMediaUrl(entry.url) : ''
        setOverride({ modelId, url })
      })
      .catch(() => {
        if (!cancelled) setOverride({ modelId, url: '' })
      })
    return () => { cancelled = true }
  }, [modelId])

  const customUrl = override.modelId === modelId ? override.url : ''
  const clearCustomUrl = () => setOverride({ modelId, url: '' })

  return [customUrl, clearCustomUrl]
}
