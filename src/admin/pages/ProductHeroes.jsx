import { useEffect, useRef, useState } from 'react'
import {
  Image as ImageIcon,
  Film,
  Upload,
  RotateCcw,
  CheckCircle2,
  Loader2,
  ExternalLink,
  X,
} from 'lucide-react'
import { PERSONAL_VEHICLES, vehicleHref } from '../../data/personalVehiclesData'
import { COMMERCIAL_2W_MAP } from '../../data/commercialVehiclesData'
import defaultCommercialVideo from '../../assets/commerical-mobility/2-commerical-hero.mp4'
import defaultAboutVideo from '../../assets/about-hero.mp4'
import aboutThumbImg from '../../assets/about-factory.jpg'
import defaultContactImg from '../../assets/contact-hero.png'
import scooty2Img from '../../assets/models/scooty-2.png'
import formScooterImg from '../../assets/home/form-image.png'
import { resolveMediaUrl } from '../../lib/api'
import {
  fetchAdminSiteSettings,
  resetProductHero,
  uploadProductHero,
} from '../services/adminApi'
import { formatDate } from '../utils/enquiry'
import ErrorAlert from '../components/ErrorAlert'

const MEDIA_RULES = {
  image: {
    label: 'Image',
    maxMb: 15,
    types: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'],
    accept: 'image/jpeg,image/png,image/webp,image/avif',
    hint: 'JPG, PNG, WebP, or AVIF · recommended 2:1 landscape · up to 15 MB',
    errorText: 'Unsupported image format. Please select a JPG, PNG, WebP, or AVIF image.',
  },
  video: {
    label: 'Video',
    maxMb: 100,
    types: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'],
    accept: 'video/mp4,video/webm,video/ogg,video/quicktime',
    hint: 'MP4, WebM, MOV, or OGG · 16:9 landscape recommended · up to 100 MB',
    errorText: 'Unsupported video format. Please select an MP4, WebM, MOV, or OGG video.',
  },
}

const BUSINESS_ROUTES = {
  'delivery-100': { href: '/delivery', thumb: scooty2Img },
  'cargo-2w': { href: '/cargo-2w', thumb: formScooterImg },
}

const PRODUCTS = [
  ...PERSONAL_VEHICLES.map((v) => ({
    id: v.id,
    name: v.name,
    category: 'personal',
    categoryLabel: 'Personal Mobility',
    mediaKind: 'image',
    subtitle: v.menu?.tag || v.tag,
    href: vehicleHref(v),
    defaultMedia: v.images?.heroBanner || v.images?.hero || v.menu?.image || '',
    thumbImage: v.menu?.image || v.images?.heroBanner || v.images?.hero || '',
  })),
  ...Object.values(COMMERCIAL_2W_MAP).map((v) => ({
    id: v.id,
    name: v.name,
    category: 'business',
    categoryLabel: 'For Business',
    mediaKind: 'video',
    badgeLabel: 'Business Video',
    subtitle: v.tag,
    href: BUSINESS_ROUTES[v.id]?.href || `/commercial-mobility/2-wheelers/${v.id}`,
    defaultMedia: defaultCommercialVideo,
    thumbImage: BUSINESS_ROUTES[v.id]?.thumb || scooty2Img,
  })),
  {
    id: 'about-hero',
    name: 'About Us',
    category: 'pages',
    categoryLabel: 'Company Page',
    mediaKind: 'video',
    badgeLabel: 'Page Video',
    subtitle: 'Manufacturing & company story hero',
    href: '/about',
    defaultMedia: defaultAboutVideo,
    thumbImage: aboutThumbImg,
  },
  {
    id: 'contact-hero',
    name: 'Contact Us',
    category: 'pages',
    categoryLabel: 'Company Page',
    mediaKind: 'image',
    badgeLabel: 'Page Image',
    subtitle: 'Leadership & support hero banner',
    href: '/contact',
    defaultMedia: defaultContactImg,
    thumbImage: defaultContactImg,
  },
]

const CATEGORY_TABS = [
  { key: 'all', label: 'All Heroes', count: PRODUCTS.length },
  { key: 'personal', label: 'Personal Mobility (Images)', count: PRODUCTS.filter((p) => p.category === 'personal').length },
  { key: 'business', label: 'For Business (Videos)', count: PRODUCTS.filter((p) => p.category === 'business').length },
  { key: 'pages', label: 'About & Contact', count: PRODUCTS.filter((p) => p.category === 'pages').length },
]

function formatBytes(bytes) {
  if (!bytes) return ''
  const mb = bytes / (1024 * 1024)
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`
}

export default function ProductHeroes() {
  const fileInputRef = useRef(null)
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id)
  const [heroMap, setHeroMap] = useState({})
  const [loading, setLoading] = useState(true)

  const [selectedFile, setSelectedFile] = useState(null)
  const [filePreviewUrl, setFilePreviewUrl] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [failedPreviewUrl, setFailedPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let cancelled = false
    fetchAdminSiteSettings()
      .then(({ productHeroImages }) => {
        if (!cancelled) setHeroMap(productHeroImages || {})
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    return () => {
      if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl)
    }
  }, [filePreviewUrl])

  const clearSelectedFile = () => {
    if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl)
    setSelectedFile(null)
    setFilePreviewUrl('')
    setUploadProgress(0)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const selectProduct = (product) => {
    setSelectedId(product.id)
    clearSelectedFile()
    setError('')
    setSuccess('')
  }

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory)
    const filtered = nextCategory === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === nextCategory)
    if (!filtered.some((p) => p.id === selectedId) && filtered[0]) {
      selectProduct(filtered[0])
    }
  }

  const visibleProducts = category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)
  const activeProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0]
  const mediaRule = MEDIA_RULES[activeProduct.mediaKind]
  const activeOverride = heroMap[activeProduct.id]
  const overrideUrl = activeOverride?.source === 'upload' && activeOverride?.url ? resolveMediaUrl(activeOverride.url) : ''
  const isCustom = Boolean(overrideUrl) && failedPreviewUrl !== overrideUrl
  const liveMediaSrc = isCustom ? overrideUrl : activeProduct.defaultMedia
  const busy = uploading || resetting

  const handleFilePick = (file) => {
    setError('')
    setSuccess('')
    if (!file) return

    if (!mediaRule.types.includes(file.type)) {
      setError(mediaRule.errorText)
      return
    }
    if (file.size > mediaRule.maxMb * 1024 * 1024) {
      setError(`File exceeds ${mediaRule.maxMb} MB limit.`)
      return
    }

    if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl)
    setSelectedFile(file)
    setFilePreviewUrl(URL.createObjectURL(file))
  }

  const handleUploadSubmit = async (e) => {
    e.preventDefault()
    if (!selectedFile) return
    setError('')
    setSuccess('')
    setUploading(true)
    setUploadProgress(0)
    try {
      const res = await uploadProductHero(activeProduct.id, selectedFile, setUploadProgress)
      setHeroMap(res.productHeroImages || {})
      clearSelectedFile()
      setSuccess(`${activeProduct.name} hero ${mediaRule.label.toLowerCase()} uploaded and published.`)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleReset = async () => {
    if (!window.confirm(`Reset ${activeProduct.name} hero back to its built-in default?`)) return
    setError('')
    setSuccess('')
    setResetting(true)
    try {
      const res = await resetProductHero(activeProduct.id)
      setHeroMap(res.productHeroImages || {})
      clearSelectedFile()
      setSuccess(`${activeProduct.name} hero reset to default.`)
    } catch (err) {
      setError(err.message)
    } finally {
      setResetting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-950 tracking-tight">Product &amp; Page Heroes</h2>
        <p className="text-sm text-gray-500 mt-1">
          Upload hero media for Personal Mobility (images), For Business (videos), About Us (video), and Contact Us (image).
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {CATEGORY_TABS.map((tab) => {
          const active = category === tab.key
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleCategoryChange(tab.key)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition cursor-pointer ${
                active ? 'bg-black text-white border-black' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className={`text-xs tabular-nums rounded-full px-1.5 ${active ? 'bg-white/20' : 'bg-gray-100 text-gray-500'}`}>
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      <ErrorAlert>{error}</ErrorAlert>
      {success && (
        <p className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Product selector list */}
        <section className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-950">Select Page / Product</h3>
            <span className="text-xs text-gray-400">{visibleProducts.length} items</span>
          </div>
          <ul className="divide-y divide-gray-100">
            {visibleProducts.map((product) => {
              const entry = heroMap[product.id]
              const customized = entry?.source === 'upload' && Boolean(entry?.url)
              const selected = product.id === activeProduct.id
              const thumbSrc =
                customized && product.mediaKind === 'image' ? resolveMediaUrl(entry.url) : product.thumbImage

              return (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => selectProduct(product)}
                    className={`w-full flex items-center gap-3.5 px-4 py-3.5 text-left transition cursor-pointer ${
                      selected ? 'bg-gray-950 text-white' : 'hover:bg-gray-50 text-gray-900'
                    }`}
                  >
                    <div className="w-16 h-11 rounded-xl bg-gray-100 border border-gray-200/60 overflow-hidden shrink-0 flex items-center justify-center p-1">
                      <img
                        src={thumbSrc}
                        alt={product.name}
                        onError={(e) => {
                          if (e.currentTarget.src !== product.thumbImage) e.currentTarget.src = product.thumbImage
                        }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm truncate">{product.name}</p>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            selected
                              ? 'bg-white/15 text-white'
                              : product.category === 'business'
                                ? 'bg-amber-50 text-amber-700'
                                : product.category === 'pages'
                                  ? 'bg-sky-50 text-sky-700'
                                  : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {product.badgeLabel || (product.mediaKind === 'video' ? 'Business Video' : 'Personal Image')}
                        </span>
                      </div>
                      <p className={`text-xs truncate mt-0.5 ${selected ? 'text-gray-300' : 'text-gray-500'}`}>
                        {product.subtitle}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 border ${
                        customized
                          ? selected
                            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : selected
                            ? 'bg-white/10 text-gray-300 border-white/15'
                            : 'bg-gray-50 text-gray-500 border-gray-200'
                      }`}
                    >
                      {customized ? 'Custom' : 'Default'}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Active product editor */}
        <div className="lg:col-span-7 space-y-6">
          {/* Live Hero Preview */}
          <section className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2.5 min-w-0">
                {activeProduct.mediaKind === 'video' ? (
                  <Film className="w-4 h-4 text-gray-500 shrink-0" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-gray-500 shrink-0" />
                )}
                <h3 className="font-semibold text-gray-950 truncate">{activeProduct.name} Hero</h3>
                <span
                  className={`border rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isCustom
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                >
                  {isCustom ? `Uploaded ${mediaRule.label}` : `Default ${mediaRule.label}`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isCustom && (
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50"
                  >
                    {resetting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
                    Reset
                  </button>
                )}
                <a
                  href={activeProduct.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> View Page
                </a>
              </div>
            </div>

            <div className="p-5 space-y-3">
              {loading ? (
                <div className="aspect-video w-full rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
              ) : activeProduct.mediaKind === 'video' ? (
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                  <video
                    key={liveMediaSrc}
                    src={liveMediaSrc}
                    controls
                    muted
                    autoPlay
                    loop
                    playsInline
                    onError={() => {
                      if (isCustom) setFailedPreviewUrl(overrideUrl)
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-[2/1] w-full rounded-xl overflow-hidden bg-gradient-to-b from-white via-[#F4F8F5] to-[#E3EFE6] border border-gray-100 flex items-center justify-center">
                  <img
                    src={liveMediaSrc}
                    alt={`${activeProduct.name} hero`}
                    onError={() => {
                      if (isCustom) setFailedPreviewUrl(overrideUrl)
                    }}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
                <span>
                  <strong className="text-gray-700">Current:</strong>{' '}
                  {isCustom
                    ? activeOverride.originalName || activeOverride.filename
                    : activeProduct.mediaKind === 'video'
                      ? 'Built-in default hero video'
                      : 'Built-in default hero image'}
                </span>
                {activeOverride?.size > 0 && (
                  <span>
                    <strong className="text-gray-700">Size:</strong> {formatBytes(activeOverride.size)}
                  </span>
                )}
                {activeOverride?.updatedAt && (
                  <span>
                    <strong className="text-gray-700">Updated:</strong> {formatDate(activeOverride.updatedAt)}
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Upload new hero media */}
          <section className="bg-white border border-gray-200/80 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-1">
              <Upload className="w-4 h-4 text-emerald-600" />
              <h3 className="font-semibold text-gray-950">Upload Hero {mediaRule.label}</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              {mediaRule.hint}. Replaces the hero {mediaRule.label.toLowerCase()} on {activeProduct.name}.
            </p>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept={mediaRule.accept}
                onChange={(e) => handleFilePick(e.target.files?.[0])}
                className="hidden"
              />

              {!selectedFile ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={busy}
                  className="w-full border-2 border-dashed border-gray-200 hover:border-emerald-500 bg-[#FAFBFD] hover:bg-emerald-50/30 rounded-2xl p-6 text-center transition cursor-pointer disabled:opacity-60"
                >
                  <Upload className="w-5 h-5 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">
                    Choose {mediaRule.label.toLowerCase()} file
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{mediaRule.hint}</p>
                </button>
              ) : (
                <div className="space-y-2.5 bg-[#FAFBFD] border border-gray-200 rounded-2xl p-3.5">
                  {activeProduct.mediaKind === 'video' ? (
                    <div className="aspect-video rounded-xl overflow-hidden bg-black">
                      <video
                        src={filePreviewUrl}
                        controls
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[2/1] rounded-xl overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
                      <img src={filePreviewUrl} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{selectedFile.name}</p>
                      <p className="text-gray-500">{formatBytes(selectedFile.size)}</p>
                    </div>
                    {!uploading && (
                      <button
                        type="button"
                        onClick={clearSelectedFile}
                        aria-label="Remove selected file"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {uploading && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-gray-600">
                    <span>Uploading…</span>
                    <span className="tabular-nums">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-150"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={!selectedFile || busy}
                className="w-full sm:w-auto py-2.5 px-6 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
                {uploading ? `Uploading (${uploadProgress}%)…` : 'Upload & Publish'}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}
