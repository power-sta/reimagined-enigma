'use client'

import { useState, useEffect } from 'react'
import { useEditorStore } from '../../../store/editorStore'
import { AlertCircle, CheckCircle, Search, Eye } from 'lucide-react'

/**
 * SEO Panel Component
 * 
 * Fitur:
 * - Meta Title input dengan karakter counter
 * - Meta Description input dengan karakter counter
 * - SEO Preview (Google snippet simulation)
 * - Validation warnings
 */
export function SEOPanel() {
  const { 
    metaTitle, 
    metaDescription, 
    title,
    updateArticleData 
  } = useEditorStore()

  const [localTitle, setLocalTitle] = useState(metaTitle)
  const [localDesc, setLocalDesc] = useState(metaDescription)

  // Sync dengan store
  useEffect(() => {
    setLocalTitle(metaTitle || title)
  }, [metaTitle, title])

  useEffect(() => {
    setLocalDesc(metaDescription)
  }, [metaDescription])

  // Debounced update
  useEffect(() => {
    const timer = setTimeout(() => {
      updateArticleData({ metaTitle: localTitle })
    }, 500)
    return () => clearTimeout(timer)
  }, [localTitle, updateArticleData])

  useEffect(() => {
    const timer = setTimeout(() => {
      updateArticleData({ metaDescription: localDesc })
    }, 500)
    return () => clearTimeout(timer)
  }, [localDesc, updateArticleData])

  // Validation
  const titleLength = localTitle?.length || 0
  const descLength = localDesc?.length || 0
  const titleValid = titleLength > 0 && titleLength <= 60
  const descValid = descLength > 0 && descLength <= 160

  return (
  return (
    <div className="seo-panel p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-150 dark:border-white/5">
        <div className="p-2 rounded-xl bg-red-50 dark:bg-red-500/10">
          <Search className="w-4 h-4 text-brand-red dark:text-red-400" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white">SEO Settings</h3>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            Optimalkan artikel untuk mesin pencari
          </p>
        </div>
      </div>

      {/* Meta Title */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
            Meta Title
          </label>
          <span className={`text-[10px] font-bold ${titleLength > 60 ? 'text-red-500 animate-pulse' : 'text-gray-400'}`}>
            {titleLength}/60
          </span>
        </div>
        <input
          type="text"
          value={localTitle || ''}
          onChange={(e) => setLocalTitle(e.target.value)}
          placeholder={title || 'Judul artikel...'}
          className={`
            w-full px-3.5 py-2.5 rounded-xl border text-sm
            bg-white dark:bg-slate-900/40
            border-gray-250 dark:border-slate-800
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-650
            focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red
            transition-all duration-300
            ${!titleValid && titleLength > 0 ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500' : ''}
          `}
        />
        {titleValid ? (
          <p className="flex items-center gap-1.5 text-[11px] text-green-600 dark:text-green-400 font-semibold">
            <CheckCircle className="w-3.5 h-3.5" />
            Title optimal untuk SEO
          </p>
        ) : titleLength > 60 ? (
          <p className="flex items-center gap-1.5 text-[11px] text-red-550 dark:text-red-400 font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            Title terlalu panjang ({titleLength - 60} karakter berlebih)
          </p>
        ) : (
          <p className="text-[11px] text-gray-450 dark:text-gray-500 font-medium">
            Gunakan 50-60 karakter untuk hasil optimal
          </p>
        )}
      </div>

      {/* Meta Description */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
            Meta Description
          </label>
          <span className={`text-[10px] font-bold ${descLength > 160 ? 'text-red-500 animate-pulse' : 'text-gray-400'}`}>
            {descLength}/160
          </span>
        </div>
        <textarea
          value={localDesc || ''}
          onChange={(e) => setLocalDesc(e.target.value)}
          placeholder="Deskripsi singkat artikel untuk snippet Google..."
          rows={3}
          className={`
            w-full px-3.5 py-2.5 rounded-xl border text-sm resize-none
            bg-white dark:bg-slate-900/40
            border-gray-250 dark:border-slate-800
            text-gray-900 dark:text-white
            placeholder-gray-400 dark:placeholder-gray-650
            focus:ring-2 focus:ring-brand-red/10 focus:border-brand-red
            transition-all duration-300
            ${!descValid && descLength > 0 ? 'border-red-500 focus:ring-red-500/10 focus:border-red-500' : ''}
          `}
        />
        {descValid ? (
          <p className="flex items-center gap-1.5 text-[11px] text-green-600 dark:text-green-400 font-semibold">
            <CheckCircle className="w-3.5 h-3.5" />
            Description optimal untuk SEO
          </p>
        ) : descLength > 160 ? (
          <p className="flex items-center gap-1.5 text-[11px] text-red-550 dark:text-red-400 font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            Description terlalu panjang ({descLength - 160} karakter berlebih)
          </p>
        ) : (
          <p className="text-[11px] text-gray-450 dark:text-gray-500 font-medium">
            Gunakan 120-160 karakter untuk hasil optimal
          </p>
        )}
      </div>

      {/* SEO Preview */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-brand-red dark:text-red-450" />
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
            Preview Google
          </span>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900/30 rounded-xl border border-gray-250 dark:border-slate-800 hover:scale-[1.02] transition-transform duration-300 shadow-xs">
          {/* Google Snippet Preview */}
          <div className="space-y-1">
            <div className="text-blue-700 dark:text-blue-400 text-xs truncate font-medium">
              beritakarya.com
            </div>
            <div className="text-blue-800 dark:text-blue-300 text-base font-semibold leading-tight hover:underline cursor-pointer">
              {localTitle || title || 'Judul Artikel'}
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-[11px] leading-relaxed line-clamp-2 mt-1">
              {localDesc || 'Deskripsi artikel akan muncul di sini. Tambahkan meta description untuk hasil yang lebih baik.'}
            </div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="p-4 bg-brand-red/[0.02] dark:bg-red-500/[0.02] rounded-xl border border-brand-red/10 dark:border-red-500/10">
        <h4 className="text-xs font-bold text-brand-red dark:text-red-400 mb-2 flex items-center gap-1.5">
          💡 Tips SEO
        </h4>
        <ul className="text-[11px] text-gray-600 dark:text-gray-400 space-y-1.5 font-medium">
          <li className="flex items-start gap-1">• <span>Masukkan keyword utama di awal judul</span></li>
          <li className="flex items-start gap-1">• <span>Gunakan deskripsi yang menarik dan relevan</span></li>
          <li className="flex items-start gap-1">• <span>Pastikan meta title unik untuk setiap halaman</span></li>
          <li className="flex items-start gap-1">• <span>Hindari keyword stuffing</span></li>
        </ul>
      </div>
    </div>
  )
}

export default SEOPanel