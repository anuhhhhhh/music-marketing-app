import { useState } from 'react'

const TABS = [
  { id: 'campaign', label: 'Campaign Planner', icon: '🎯' },
  { id: 'tiktok', label: 'TikTok Studio', icon: '📱' },
  { id: 'playlist', label: 'Playlist Pitcher', icon: '🎵' },
  { id: 'schedule', label: 'Content Schedule', icon: '📅' },
  { id: 'rollout', label: 'Rollout Strategy', icon: '🚀' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('campaign')

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Header */}
      <header className="border-b border-zinc-800 px-10 py-5">
        <h1 className="text-2xl font-bold">🎵 bizzle.ai</h1>
        <p className="text-zinc-500 text-sm">Music Marketing AI</p>
      </header>

      {/* Nav Tabs */}
      <nav className="flex border-b border-zinc-800 px-10">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-yellow-500 text-yellow-500'
                : 'border-transparent text-zinc-500 hover:text-white'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-10 py-10">
        <p className="text-zinc-400">Active tab: {activeTab}</p>
      </main>

    </div>
  )
}