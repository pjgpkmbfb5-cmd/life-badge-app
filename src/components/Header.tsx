import React from 'react';
import type { BadgeTier } from '../data/badges';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedTier: BadgeTier | 'all';
  onTierChange: (t: BadgeTier | 'all') => void;
  onAddClick: () => void;
  onReset: () => void;
  unlocked: number;
  total: number;
}

const TIER_FILTERS: Array<{ key: BadgeTier | 'all'; label: string; icon: string }> = [
  { key: 'all', label: '全部', icon: '🏆' },
  { key: 'bronze', label: '青铜', icon: '🥉' },
  { key: 'silver', label: '白银', icon: '🥈' },
  { key: 'gold', label: '黄金', icon: '🥇' },
  { key: 'diamond', label: '钻石', icon: '💠' },
];

export const Header: React.FC<HeaderProps> = ({
  searchQuery, onSearchChange, selectedTier, onTierChange, onAddClick, onReset, unlocked, total
}) => {
  const [showReset, setShowReset] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#FFFBEB] via-[#FAFAF9]/95 to-[#FAFAF9]/90 backdrop-blur-sm pb-2">
      <div className="px-4 pt-4 sm:px-6 sm:pt-6">
        {/* Title row */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-800 tracking-tight">
              人生成就勋章
            </h1>
            <p className="text-xs text-stone-400 mt-0.5">
              记录每一个值得铭记的人生里程碑
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onAddClick}
              className="w-9 h-9 rounded-xl bg-stone-800 text-white flex items-center justify-center hover:bg-stone-700 transition-colors shadow-md"
              title="添加勋章"
            >
              <span className="text-lg">+</span>
            </button>
            <button
              onClick={() => setShowReset(!showReset)}
              className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center text-stone-400 hover:bg-stone-200 transition-colors"
              title="更多"
            >
              <span className="text-sm">⋯</span>
            </button>
          </div>
        </div>

        {/* Reset confirmation */}
        {showReset && (
          <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between">
            <span className="text-xs text-red-600">确定要重置所有进度？此操作不可撤销。</span>
            <div className="flex gap-2">
              <button
                onClick={() => { onReset(); setShowReset(false); }}
                className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-medium hover:bg-red-600 transition-colors"
              >
                确认重置
              </button>
              <button
                onClick={() => setShowReset(false)}
                className="px-3 py-1.5 rounded-lg bg-white border border-stone-200 text-stone-500 text-xs font-medium hover:bg-stone-50 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        )}

        {/* Search + Tier filter */}
        <div className="flex gap-2 mb-3">
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-300">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="搜索勋章..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-200 transition-colors"
            />
          </div>
        </div>

        {/* Tier filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TIER_FILTERS.map(tier => (
            <button
              key={tier.key}
              onClick={() => onTierChange(tier.key)}
              className={`
                flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium
                transition-all duration-200 whitespace-nowrap
                ${selectedTier === tier.key
                  ? 'bg-stone-800 text-white shadow-sm'
                  : 'bg-white text-stone-500 border border-stone-200 hover:border-stone-300'
                }
              `}
            >
              {tier.icon} {tier.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
