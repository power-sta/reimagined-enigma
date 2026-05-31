'use client'

import { useState, useMemo } from 'react'
import { useEditorStore } from '../../../store/editorStore'
import { CATEGORIES_CONFIG, CategoryItem } from '../../../lib/constants'
import { MediaLibraryModal } from '../MediaLibraryModal'
import { type MediaItem } from '../../../hooks/useMediaLibrary'
import { Image, Tag, Flag, Zap, Star, Sparkles, ChevronDown, Upload, ImageIcon, X, FolderOpen } from 'lucide-react'
import { useImageUpload } from '../../../hooks/useImageUpload'

export function TabSettings() {
  const { 
    categoryId, 
    tags, 
    featuredImage,
    isBreaking,
    isExclusive,
    isFeatured,
    updateArticleData 
  } = useEditorStore()

  const { upload, uploading, reset: resetUpload } = useImageUpload()

  const [localTags, setLocalTags] = useState<string[]>(tags)
  const [tagInput, setTagInput] = useState('')
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  const [showMediaLibrary, setShowMediaLibrary] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)

  // Get flat list of categories for dropdown
  const flatCategories = useMemo(() => {
    const result: CategoryItem[] = []
    CATEGORIES_CONFIG.forEach(cat => {
      result.push(cat)
      if (cat.subCategories) {
        cat.subCategories.forEach(sub => {
          result.push({ name: sub.name, slug: sub.slug })
        })
      }
    })
    return result
  }, [])

  // Find selected category name
  const selectedCategoryName = useMemo(() => {
    const found = flatCategories.find(c => c.slug === categoryId)
    return found?.name || 'Pilih kategori...'
  }, [categoryId, flatCategories])

  const handleAddTag = () => {
    if (tagInput.trim() && !localTags.includes(tagInput.trim())) {
      const newTags = [...localTags, tagInput.trim()]
      setLocalTags(newTags)
      updateArticleData({ tags: newTags })
      setTagInput('')
    }
  }

  const handleRemoveTag = (tag: string) => {
    const newTags = localTags.filter(t => t !== tag)
    setLocalTags(newTags)
    updateArticleData({ tags: newTags })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleCategorySelect = (slug: string) => {
    updateArticleData({ categoryId: slug || null })
    setShowCategoryDropdown(false)
  }

  const handleMediaSelect = (media: MediaItem) => {
    updateArticleData({ featuredImage: media.url })
    setShowMediaLibrary(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const result = await upload(file)
      if (result) {
        updateArticleData({ featuredImage: result.url })
      }
    } finally {
      setUploadingImage(false)
      resetUpload()
    }
  }

  const handleRemoveFeaturedImage = () => {
    updateArticleData({ featuredImage: '' })
  }

  return (
    <div className="p-5 space-y-6">
      {/* Featured Image */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
          <Image size={13} className="text-brand-red dark:text-red-400" />
          Gambar Utama
        </label>
        
        {featuredImage ? (
          <div className="relative group overflow-hidden rounded-xl border border-gray-200 dark:border-white/5 shadow-sm">
            <img 
              src={featuredImage} 
              alt="Featured" 
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5 backdrop-blur-xs">
              <button
                onClick={() => setShowMediaLibrary(true)}
                className="p-2.5 bg-white/90 hover:bg-white rounded-lg hover:scale-110 active:scale-95 transition-all shadow-md text-gray-700"
                title="Pilih dari Galeri"
              >
                <FolderOpen className="w-4 h-4" />
              </button>
              <button
                onClick={handleRemoveFeaturedImage}
                className="p-2.5 bg-red-600 hover:bg-red-500 rounded-lg hover:scale-110 active:scale-95 transition-all shadow-md text-white"
                title="Hapus"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {/* Upload Button */}
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                disabled={uploadingImage}
              />
              <div className="aspect-video rounded-xl border-2 border-dashed border-gray-200 dark:border-slate-800 hover:border-brand-red/50 dark:hover:border-red-500/50 transition-all duration-300 flex flex-col items-center justify-center gap-2 text-gray-400 dark:text-gray-500 hover:text-brand-red dark:hover:text-red-400 bg-gray-50/50 dark:bg-slate-900/30 hover:scale-[1.02] active:scale-[0.98]">
                {uploadingImage ? (
                  <div className="w-5 h-5 border-2 border-brand-red/30 border-t-brand-red rounded-full animate-spin" />
                ) : (
                  <>
                    <Upload size={18} />
                    <span className="text-[11px] font-semibold">Upload Baru</span>
                  </>
                )}
              </div>
            </label>
            
            {/* Gallery Button */}
            <button
              onClick={() => setShowMediaLibrary(true)}
              className="aspect-video rounded-xl border-2 border-dashed border-gray-200 dark:border-slate-800 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center justify-center gap-2 text-gray-400 dark:text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 bg-gray-50/50 dark:bg-slate-900/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              <ImageIcon size={18} />
              <span className="text-[11px] font-semibold">Pilih Galeri</span>
            </button>
          </div>
        )}
      </div>

      {/* Category Dropdown */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
          <Tag size={13} className="text-brand-red dark:text-red-400" />
          Kategori
        </label>
        <div className="relative">
          <button
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 text-sm text-left hover:border-brand-red/30 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 transition-all duration-300 text-gray-800 dark:text-gray-250"
          >
            <span className={categoryId ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-400'}>
              {selectedCategoryName}
            </span>
            <ChevronDown size={15} className="text-gray-400 transition-transform duration-300" style={{ transform: showCategoryDropdown ? 'rotate(180deg)' : 'none' }} />
          </button>
          
          {showCategoryDropdown && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowCategoryDropdown(false)} 
              />
              <div className="absolute top-full left-0 right-0 z-50 mt-1.5 bg-white dark:bg-[#0f172a] rounded-xl border border-gray-200 dark:border-slate-800 shadow-xl max-h-[220px] overflow-y-auto divide-y divide-gray-100 dark:divide-white/5 animate-fade-in">
                <button
                  onClick={() => handleCategorySelect('')}
                  className="w-full px-4 py-2.5 text-left text-xs font-semibold text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  Hapus pilihan
                </button>
                {CATEGORIES_CONFIG.map((cat) => (
                  <div key={cat.slug} className="py-1">
                    {/* Parent Category */}
                    <button
                      onClick={() => handleCategorySelect(cat.slug)}
                      className={`w-full px-4 py-2 text-left text-xs font-bold hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors ${
                        categoryId === cat.slug ? 'text-brand-red bg-brand-red/[0.03] dark:text-red-400' : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {cat.name}
                    </button>
                    {/* Sub Categories */}
                    {cat.subCategories?.map((sub) => (
                      <button
                        key={sub.slug}
                        onClick={() => handleCategorySelect(sub.slug)}
                        className={`w-full px-5 py-2 text-left text-xs hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors ${
                          categoryId === sub.slug ? 'text-brand-red bg-brand-red/[0.03] dark:text-red-400 font-semibold' : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        ↳ {sub.name}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
          <Tag size={13} className="text-brand-red dark:text-red-400" />
          Tags
        </label>
        {localTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2 p-1.5 bg-gray-50/50 dark:bg-slate-900/30 border border-gray-150 dark:border-white/5 rounded-xl">
            {localTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-white dark:bg-slate-800 border border-gray-150 dark:border-white/5 rounded-lg text-[11px] font-semibold text-gray-700 dark:text-gray-300 shadow-xs"
              >
                {tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="text-gray-400 hover:text-red-500 transition-colors ml-0.5"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tekan Enter untuk menambah tag..."
          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 transition-all duration-300 placeholder-gray-400 dark:placeholder-gray-650"
        />
      </div>

      {/* Editorial Badges */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
          <Flag size={13} className="text-brand-red dark:text-red-400" />
          Badge Editorial
        </label>
        
        <label className="flex items-center gap-3.5 p-3.5 rounded-xl border border-gray-200 dark:border-slate-800 cursor-pointer hover:border-brand-red/30 dark:hover:border-red-500/30 hover:bg-brand-red/[0.01] dark:hover:bg-red-500/[0.01] transition-all duration-300">
          <input
            type="checkbox"
            checked={isBreaking}
            onChange={(e) => updateArticleData({ isBreaking: e.target.checked })}
            className="rounded text-brand-red focus:ring-brand-red/20 w-4 h-4 accent-brand-red border-gray-300 dark:border-slate-700"
          />
          <div className="flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-red-500" />
            <div>
              <span className="text-xs font-bold text-gray-800 dark:text-gray-200 block">Breaking News</span>
              <span className="text-[10px] text-gray-450 dark:text-gray-400 mt-0.5">Tampilkan badge merah menyala</span>
            </div>
          </div>
        </label>
        
        <label className="flex items-center gap-3.5 p-3.5 rounded-xl border border-gray-200 dark:border-slate-800 cursor-pointer hover:border-purple-500/30 dark:hover:border-purple-500/30 hover:bg-purple-500/[0.01] dark:hover:bg-purple-500/[0.01] transition-all duration-300">
          <input
            type="checkbox"
            checked={isExclusive}
            onChange={(e) => updateArticleData({ isExclusive: e.target.checked })}
            className="rounded text-purple-600 focus:ring-purple-500/20 w-4 h-4 accent-purple-600 border-gray-300 dark:border-slate-700"
          />
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <div>
              <span className="text-xs font-bold text-gray-800 dark:text-gray-200 block">Eksklusif</span>
              <span className="text-[10px] text-gray-450 dark:text-gray-400 mt-0.5">Berikan tanda konten eksklusif</span>
            </div>
          </div>
        </label>
        
        <label className="flex items-center gap-3.5 p-3.5 rounded-xl border border-gray-200 dark:border-slate-800 cursor-pointer hover:border-amber-500/30 dark:hover:border-amber-500/30 hover:bg-amber-500/[0.01] dark:hover:bg-amber-500/[0.01] transition-all duration-300">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => updateArticleData({ isFeatured: e.target.checked })}
            className="rounded text-amber-500 focus:ring-amber-500/20 w-4 h-4 accent-amber-500 border-gray-300 dark:border-slate-700"
          />
          <div className="flex items-center gap-2.5">
            <Star className="w-4 h-4 text-amber-500" />
            <div>
              <span className="text-xs font-bold text-gray-800 dark:text-gray-200 block">Featured</span>
              <span className="text-[10px] text-gray-450 dark:text-gray-400 mt-0.5">Tampilkan di halaman utama</span>
            </div>
          </div>
        </label>
      </div>

      {/* Media Library Modal */}
      <MediaLibraryModal
        isOpen={showMediaLibrary}
        onClose={() => setShowMediaLibrary(false)}
        onSelect={handleMediaSelect}
      />
    </div>
  )
}

export default TabSettings