'use client'

import { useState } from 'react'
import { Sparkles, X, Pencil, Lightbulb, ShieldCheck, Image, Search } from 'lucide-react'
import { cn } from '../../../lib/utils'
import { WriteTab } from './tabs/WriteTab'
import { OptimizeTab } from './tabs/OptimizeTab'
import { ValidateTab } from './tabs/ValidateTab'
import { ImageTab } from './tabs/ImageTab'
import { SEOAuditTab } from './tabs/SEOAuditTab'

type TabId = 'write' | 'optimize' | 'validate' | 'image' | 'seo'

const TABS = [
  { id: 'write' as const, label: 'Tulis', icon: Pencil },
  { id: 'optimize' as const, label: 'Optimasi', icon: Lightbulb },
  { id: 'validate' as const, label: 'Validasi', icon: ShieldCheck },
  { id: 'image' as const, label: 'Gambar', icon: Image },
  { id: 'seo' as const, label: 'SEO', icon: Search },
]

interface AIPanelProps {
  isOpen?: boolean
  onClose?: () => void
  editor?: any // Tiptap editor instance
}

/**
 * AI Assistant Panel for Editor
 * 
 * Provides AI-powered writing assistance with tabs:
 * - Write: Rewrite, Expand, Transcript
 * - Optimize: Headlines, SEO
 * - Validate: Grammar, Readability, Fact-check
 * - Image: Alt text & caption generation
 * - SEO: Real-time SEO audit
 */
export function AIPanel({ isOpen = true, onClose, editor }: AIPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('write')
  const [model] = useState('gpt-4o')

  if (!isOpen) return null

  return (
    <div className="w-full bg-transparent flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-150 dark:border-white/5 bg-purple-500/[0.02]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-900/30">
            <Sparkles size={14} className="text-purple-600 dark:text-purple-400" />
          </div>
          <span className="font-extrabold text-xs uppercase tracking-wider text-purple-700 dark:text-purple-400">AI Assistant</span>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-200/50 dark:hover:bg-white/5 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-150 dark:border-white/5 overflow-x-auto no-scrollbar bg-gray-50/20 dark:bg-slate-950/10">
        {TABS.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-all border-b-2 hover:bg-gray-50/50 dark:hover:bg-white/[0.02]',
                activeTab === tab.id
                  ? 'border-purple-500 text-purple-655 dark:text-purple-400 font-bold bg-purple-500/[0.01]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              )}
            >
              <Icon size={13} className={cn('transition-transform duration-200', activeTab === tab.id ? 'scale-110' : '')} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'write' && <WriteTab model={model} />}
        {activeTab === 'optimize' && <OptimizeTab model={model} />}
        {activeTab === 'validate' && <ValidateTab model={model} />}
        {activeTab === 'image' && <ImageTab model={model} />}
        {activeTab === 'seo' && <SEOAuditTab />}
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-gray-150 dark:border-white/5 bg-gray-50/30 dark:bg-slate-950/20">
        <p className="text-[10px] text-gray-450 dark:text-gray-500 font-medium text-center">
          Model: {model} • Powered by OpenAI
        </p>
      </div>
    </div>
  )
}