import { useEffect, useRef, useState } from 'react'
import { Upload, RotateCcw, CheckCircle2, Loader2, Film, ExternalLink, X } from 'lucide-react'
import defaultHeroVideo from '../../assets/home/hero-1.mp4'
import { resolveMediaUrl } from '../../lib/api'
import {
  fetchAdminSiteSettings,
  resetHeroVideo,
  uploadHeroVideo,
} from '../services/adminApi'
import { formatDate } from '../utils/enquiry'
import ErrorAlert from '../components/ErrorAlert'

const MAX_VIDEO_MB = 100
const ACCEPTED_TYPES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']

function formatBytes(bytes) {
  if (!bytes) return ''
  const mb = bytes / (1024 * 1024)
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`
}

export default function HeroVideo() {
  const fileInputRef = useRef(null)
  const [heroVideo, setHeroVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedFile, setSelectedFile] = useState(null)
  const [filePreviewUrl, setFilePreviewUrl] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [previewFallback, setPreviewFallback] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let cancelled = false
    fetchAdminSiteSettings()
      .then(({ heroVideo: hv }) => {
        if (!cancelled) setHeroVideo(hv)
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

  const handleFilePick = (file) => {
    setError('')
    setSuccess('')
    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Unsupported video format. Please select an MP4, WebM, MOV, or OGG video.')
      return
    }
    if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      setError(`Video file exceeds ${MAX_VIDEO_MB} MB limit.`)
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
      const res = await uploadHeroVideo(selectedFile, setUploadProgress)
      setPreviewFallback(false)
      setHeroVideo(res.heroVideo)
      clearSelectedFile()
      setSuccess('Hero section video uploaded and published.')
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleReset = async () => {
    if (!window.confirm('Reset the homepage hero video back to the built-in default video?')) return
    setError('')
    setSuccess('')
    setResetting(true)
    try {
      const res = await resetHeroVideo()
      setPreviewFallback(false)
      setHeroVideo(res.heroVideo)
      clearSelectedFile()
      setSuccess('Hero section video reset to the built-in default.')
    } catch (err) {
      setError(err.message)
    } finally {
      setResetting(false)
    }
  }

  const isCustom = heroVideo?.source === 'upload' && Boolean(heroVideo?.url) && !previewFallback
  const activeSrc = isCustom ? resolveMediaUrl(heroVideo.url) : defaultHeroVideo
  const busy = uploading || resetting

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-950 tracking-tight">Homepage Hero Video</h2>
          <p className="text-sm text-gray-500 mt-1">
            Upload a video for the full-screen background in the homepage hero section.
          </p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          <ExternalLink className="w-4 h-4" /> Preview Homepage
        </a>
      </div>

      <ErrorAlert>{error}</ErrorAlert>
      {success && (
        <p className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
        </p>
      )}

      {/* Current Live Video Preview */}
      <section className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <Film className="w-4 h-4 text-gray-500" />
            <h3 className="font-semibold text-gray-950">Currently Live on Homepage</h3>
            <span
              className={`border rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                isCustom
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-gray-100 text-gray-700 border-gray-200'
              }`}
            >
              {isCustom ? 'Uploaded Video' : 'Default Video'}
            </span>
          </div>
          {isCustom && (
            <button
              type="button"
              onClick={handleReset}
              disabled={busy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50"
            >
              {resetting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
              Reset to default
            </button>
          )}
        </div>

        <div className="p-5 space-y-4">
          {loading ? (
            <div className="aspect-video max-h-[380px] w-full rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          ) : (
            <div className="relative aspect-video max-h-[380px] w-full rounded-xl overflow-hidden bg-black">
              <video
                key={activeSrc}
                src={activeSrc}
                controls
                muted
                autoPlay
                loop
                playsInline
                onError={() => {
                  if (isCustom) setPreviewFallback(true)
                }}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
            <span>
              <strong className="text-gray-700">Source:</strong>{' '}
              {isCustom ? heroVideo?.originalName || heroVideo?.filename : 'Built-in default (hero-1.mp4)'}
            </span>
            {heroVideo?.size > 0 && (
              <span>
                <strong className="text-gray-700">Size:</strong> {formatBytes(heroVideo.size)}
              </span>
            )}
            {heroVideo?.updatedAt && (
              <span>
                <strong className="text-gray-700">Updated:</strong> {formatDate(heroVideo.updatedAt)}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Upload New Video */}
      <section className="bg-white border border-gray-200/80 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-1">
          <Upload className="w-4 h-4 text-emerald-600" />
          <h3 className="font-semibold text-gray-950">Upload New Video</h3>
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Upload an MP4, WebM, MOV, or OGG file (max {MAX_VIDEO_MB} MB). Replaces the current homepage hero video.
        </p>

        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm,video/ogg,video/quicktime"
            onChange={(e) => handleFilePick(e.target.files?.[0])}
            className="hidden"
          />

          {!selectedFile ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={busy}
              className="w-full border-2 border-dashed border-gray-200 hover:border-emerald-500 bg-[#FAFBFD] hover:bg-emerald-50/30 rounded-2xl p-8 text-center transition cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-800">Click to choose a video file</p>
              <p className="text-xs text-gray-400 mt-1">16:9 landscape MP4 recommended · up to {MAX_VIDEO_MB} MB</p>
            </button>
          ) : (
            <div className="space-y-3 bg-[#FAFBFD] border border-gray-200 rounded-2xl p-4">
              <div className="relative aspect-video max-h-[300px] rounded-xl overflow-hidden bg-black">
                <video
                  src={filePreviewUrl}
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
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
                <span>Uploading video…</span>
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
  )
}
