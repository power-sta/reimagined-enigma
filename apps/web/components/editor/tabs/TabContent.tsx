'use client'

import { useEditorStore } from '../../../store/editorStore'
import { FileText, Hash, Image, Layout } from 'lucide-react'

export function TabContent() {
  const { blocks } = useEditorStore()
  
  // Calculate stats
  const paragraphCount = blocks.filter(b => b.type === 'paragraph').length
  const headingCount = blocks.filter(b => b.type === 'heading').length
  const imageCount = blocks.filter(b => b.type === 'image').length
  
  // Estimate reading time (200 words per minute) - accurate sync including list items
  const wordCount = blocks.reduce((count, block) => {
    const content = (block as any).content || ''
    const items = (block as any).items || []
    
    // Count words in content
    const textContent = content.replace(/<[^>]*>/g, ' ').trim()
    const words = textContent.split(/\s+/).filter(w => w.length > 0)
    
    // Count words in list items
    const listWords = items.reduce((acc: number, item: string) => {
      const clean = item.replace(/<[^>]*>/g, ' ').trim()
      return acc + clean.split(/\s+/).filter(w => w.length > 0).length
    }, 0)
    
    return count + words.length + listWords
  }, 0)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <div className="p-5 space-y-6">
      {/* Word Count Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-gray-50/50 dark:bg-slate-900/30 border border-gray-100 dark:border-white/5 rounded-xl hover:scale-[1.02] hover:border-brand-red/20 dark:hover:border-red-500/20 transition-all duration-300 shadow-sm">
          <div className="text-2xl font-black text-brand-black dark:text-white">
            {wordCount.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">Words</div>
        </div>
        <div className="p-4 bg-gray-50/50 dark:bg-slate-900/30 border border-gray-100 dark:border-white/5 rounded-xl hover:scale-[1.02] hover:border-brand-red/20 dark:hover:border-red-500/20 transition-all duration-300 shadow-sm">
          <div className="text-2xl font-black text-brand-black dark:text-white">
            {readingTime}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-1">Min read</div>
        </div>
      </div>

      {/* Block Stats */}
      <div className="space-y-3">
        <h4 className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 dark:text-gray-500">
          Block Statistics
        </h4>
        <div className="divide-y divide-gray-100 dark:divide-white/5 bg-gray-50/30 dark:bg-slate-900/10 border border-gray-100 dark:border-white/5 rounded-xl overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3 text-xs hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
            <span className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
              <FileText size={14} className="text-brand-red dark:text-red-400" />
              Paragraphs
            </span>
            <span className="font-bold text-gray-900 dark:text-white">{paragraphCount}</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 text-xs hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
            <span className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
              <Hash size={14} className="text-brand-red dark:text-red-400" />
              Headings
            </span>
            <span className="font-bold text-gray-900 dark:text-white">{headingCount}</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 text-xs hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">
            <span className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
              <Image size={14} className="text-brand-red dark:text-red-400" />
              Images
            </span>
            <span className="font-bold text-gray-900 dark:text-white">{imageCount}</span>
          </div>
          <div className="flex justify-between items-center px-4 py-3 text-xs bg-gray-50/50 dark:bg-slate-900/20 hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors font-semibold">
            <span className="flex items-center gap-2.5 text-gray-800 dark:text-gray-300">
              <Layout size={14} className="text-brand-red dark:text-red-400" />
              Total Blocks
            </span>
            <span className="font-extrabold text-brand-red dark:text-red-400">{blocks.length}</span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default TabContent