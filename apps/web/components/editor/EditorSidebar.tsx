'use client'

import { cn } from '../../lib/utils'
import { ChevronRight, FileText, Settings, Search, History, Sparkles } from 'lucide-react'
import { SEOPanel } from './seo/SEOPanel'
import { TabSettings } from './tabs/TabSettings'
import { TabContent } from './tabs/TabContent'
import { AIPanel } from './ai/AIPanel'
import { useEditorStore } from '../../store/editorStore'

interface EditorSidebarProps {
  isOpen: boolean
  onToggle: () => void
}

type TabType = 'content' | 'settings' | 'seo' | 'history' | 'assist'

export function EditorSidebar({ isOpen, onToggle }: EditorSidebarProps) {
  const { activeTab, setActiveTab } = useEditorStore()
  
  const tabs: { id: TabType; label: string; icon: typeof FileText }[] = [
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'seo', label: 'SEO', icon: Search },
    { id: 'history', label: 'History', icon: History },
    { id: 'assist', label: 'AI', icon: Sparkles },
  ]
  
  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-35 p-2 bg-brand-red text-white rounded-l-lg shadow-lg hover:bg-red-700 transition-all"
        title="Open sidebar"
      >
        <ChevronRight size={16} className="rotate-180" />
      </button>
    )
  }
  
  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        onClick={onToggle}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden cursor-pointer"
      />
      <aside className="fixed lg:static inset-y-0 right-0 z-50 w-80 max-w-[85%] lg:max-w-none flex-shrink-0 border-l border-gray-200 dark:border-white/5 bg-white dark:bg-[#0f172a] flex flex-col overflow-hidden shadow-2xl lg:shadow-none">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-150 dark:border-white/5 bg-gray-50/50 dark:bg-slate-950/20">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
          Panel Editor
        </h3>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-gray-200/50 dark:hover:bg-white/5 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-all"
          title="Close sidebar"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-150 dark:border-white/5 bg-gray-50/20 dark:bg-slate-950/10">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex-1 flex items-center justify-center gap-1 px-2 py-3 text-xs font-bold transition-all relative',
                activeTab === tab.id
                  ? 'text-brand-red dark:text-red-500 bg-brand-red/[0.02] dark:bg-red-500/[0.02]'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-50/50 dark:hover:bg-white/[0.02]'
              )}
              title={tab.label}
            >
              <Icon size={15} className={cn('transition-transform duration-200', activeTab === tab.id ? 'scale-110' : '')} />
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand-red dark:bg-red-500 rounded-t-full" />
              )}
            </button>
          )
        })}
      </div>
      
      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'content' && <TabContent />}
        {activeTab === 'settings' && <TabSettings />}
        {activeTab === 'seo' && <SEOPanel />}
        {activeTab === 'history' && (
          <div className="p-5 text-center py-12 text-gray-400">
            <History size={36} className="mx-auto mb-3 opacity-40 text-brand-red dark:text-red-500" />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Riwayat Versi</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Fitur riwayat versi akan segera hadir</p>
          </div>
        )}
        {activeTab === 'assist' && <AIPanel />}
      </div>
    </aside>
    </>
  )
}

export default EditorSidebar