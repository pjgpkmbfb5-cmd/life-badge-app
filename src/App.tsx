import React from 'react';
import { useBadges } from './hooks/useBadges';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { BadgeGrid } from './components/BadgeGrid';
import { BadgeDetail } from './components/BadgeDetail';
import { AddBadgeModal } from './components/AddBadgeModal';
import { StatsPanel } from './components/StatsPanel';
import { ProfileTab } from './components/ProfileTab';

type Tab = 'badges' | 'stats' | 'profile';

const TAB_ITEMS: Array<{ key: Tab; label: string; icon: string }> = [
  { key: 'badges', label: '勋章墙', icon: '🛡️' },
  { key: 'stats', label: '统计', icon: '📊' },
  { key: 'profile', label: '我的', icon: '👤' },
];

export default function App() {
  const {
    badges, allBadges, unlockedIds,
    selectedCategory, setSelectedCategory,
    selectedTier, setSelectedTier,
    searchQuery, setSearchQuery,
    selectedBadge, setSelectedBadge,
    showAddModal, setShowAddModal,
    unlockAnimation,
    unlockBadge, lockBadge,
    addCustomBadge, deleteBadge,
    resetAll, stats, isUnlocked,
  } = useBadges();

  const [activeTab, setActiveTab] = React.useState<Tab>('badges');

  // Count badges per category for filter labels
  const categoryCounts: Record<string, { total: number; unlocked: number }> = {
    all: { total: allBadges.length, unlocked: unlockedIds.length },
  };
  stats.byCategory.forEach(cat => {
    categoryCounts[cat.key] = { total: cat.total, unlocked: cat.unlocked };
  });

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      {activeTab === 'badges' && (
        <>
          <Header
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedTier={selectedTier}
            onTierChange={setSelectedTier}
            onAddClick={() => setShowAddModal(true)}
            onReset={resetAll}
            unlocked={stats.unlocked}
            total={stats.total}
          />
          <div className="pt-1">
            <CategoryFilter
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              counts={categoryCounts}
            />
          </div>
          <div className="pt-3">
            <BadgeGrid
              badges={badges}
              isUnlocked={isUnlocked}
              unlockAnimation={unlockAnimation}
              onBadgeClick={setSelectedBadge}
            />
          </div>
        </>
      )}

      {activeTab === 'stats' && (
        <div className="pb-2">
          <div className="px-4 pt-4 sm:px-6 sm:pt-6">
            <h1 className="text-xl sm:text-2xl font-bold text-stone-800 tracking-tight mb-1">
              成就统计
            </h1>
            <p className="text-xs text-stone-400">追踪你的勋章收集进度</p>
          </div>
          <StatsPanel stats={stats} />
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="pb-2">
          <div className="px-4 pt-4 sm:px-6 sm:pt-6">
            <h1 className="text-xl sm:text-2xl font-bold text-stone-800 tracking-tight mb-1">
              我的
            </h1>
            <p className="text-xs text-stone-400">管理你的勋章收藏</p>
          </div>
          <ProfileTab
            unlocked={stats.unlocked}
            total={stats.total}
            onReset={resetAll}
          />
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-stone-100 safe-area-bottom">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {TAB_ITEMS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                flex flex-col items-center gap-0.5 py-1 px-5 rounded-xl
                transition-all duration-200 min-w-[80px]
                ${activeTab === tab.key
                  ? 'text-stone-800'
                  : 'text-stone-400 hover:text-stone-500'
                }
              `}
            >
              <span className={`text-xl transition-transform duration-200 ${activeTab === tab.key ? 'scale-110' : ''}`}>
                {tab.icon}
              </span>
              <span className={`text-xs font-medium ${activeTab === tab.key ? 'font-semibold' : ''}`}>
                {tab.label}
              </span>
              {activeTab === tab.key && (
                <span className="w-1 h-1 rounded-full bg-stone-800 mt-0.5" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <BadgeDetail
          badge={selectedBadge}
          isUnlocked={isUnlocked(selectedBadge.id)}
          onClose={() => setSelectedBadge(null)}
          onUnlock={() => unlockBadge(selectedBadge.id)}
          onLock={() => lockBadge(selectedBadge.id)}
          onDelete={() => {
            deleteBadge(selectedBadge.id);
            setSelectedBadge(null);
          }}
        />
      )}

      {/* Add Badge Modal */}
      {showAddModal && (
        <AddBadgeModal
          onClose={() => setShowAddModal(false)}
          onAdd={addCustomBadge}
        />
      )}
    </div>
  );
}
