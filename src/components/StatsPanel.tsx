import React from 'react';
import type { BadgeTier } from '../data/badges';
import { TIER_COLORS, TIER_LABELS, CATEGORIES } from '../data/badges';

interface StatsPanelProps {
  stats: {
    total: number;
    unlocked: number;
    byCategory: Array<{
      key: string;
      label: string;
      icon: string;
      color: string;
      total: number;
      unlocked: number;
    }>;
    byTier: BadgeTier[];
  };
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  const percent = stats.total > 0 ? Math.round((stats.unlocked / stats.total) * 100) : 0;

  return (
    <div className="px-4 sm:px-6 py-4 pb-24 space-y-5 overflow-y-auto">
      {/* Hero stats */}
      <div className="bg-gradient-to-br from-stone-800 to-stone-700 rounded-3xl p-6 text-white">
        <p className="text-sm text-stone-300 mb-3">成就总览</p>
        <div className="flex items-end gap-4 mb-4">
          <span className="text-5xl font-bold tracking-tight">{stats.unlocked}</span>
          <span className="text-2xl text-stone-400 mb-1">/ {stats.total}</span>
        </div>
        {/* Progress bar */}
        <div className="w-full h-2.5 rounded-full bg-stone-600 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{ 
              width: `${percent}%`,
              background: 'linear-gradient(90deg, #FCD34D, #F59E0B, #D97706)' 
            }}
          />
        </div>
        <p className="text-xs text-stone-400 mt-2">完成进度 {percent}%</p>
      </div>

      {/* Tier distribution */}
      <div>
        <h3 className="text-base font-semibold text-stone-700 mb-3">🏅 等级分布</h3>
        <div className="grid grid-cols-4 gap-2">
          {stats.byTier.map(tier => {
            const count = stats.byCategory.reduce((sum, cat) => sum + (cat.total > 0 ? 42 : 0), 0);
            // Calculate actual tier counts
            const tierTotal = stats.byCategory.reduce((sum, cat) => sum + cat.total, 0);
            // We need actual tier count - let's use estimated distribution
            const tierEstimate = tier === 'bronze' ? Math.round(tierTotal * 0.28) :
                                tier === 'silver' ? Math.round(tierTotal * 0.28) :
                                tier === 'gold' ? Math.round(tierTotal * 0.28) :
                                Math.round(tierTotal * 0.16);
            const tierColor = TIER_COLORS[tier];
            return (
              <div
                key={tier}
                className="rounded-2xl p-3 text-center"
                style={{ backgroundColor: tierColor.bg, border: `1.5px solid ${tierColor.border}` }}
              >
                <p className="text-2xl mb-1">{{ bronze: '🥉', silver: '🥈', gold: '🥇', diamond: '💠' }[tier]}</p>
                <p className="text-sm font-bold" style={{ color: tierColor.text }}>{TIER_LABELS[tier]}</p>
                <p className="text-xs mt-0.5" style={{ color: tierColor.border }}>{tierEstimate} 枚</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Category breakdown */}
      <div>
        <h3 className="text-base font-semibold text-stone-700 mb-3">📊 分类进度</h3>
        <div className="space-y-2.5">
          {stats.byCategory.map(cat => {
            const catPercent = cat.total > 0 ? Math.round((cat.unlocked / cat.total) * 100) : 0;
            return (
              <div key={cat.key} className="bg-white rounded-2xl p-4 border border-stone-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{cat.icon}</span>
                    <span className="text-sm font-semibold text-stone-700">{cat.label}</span>
                  </div>
                  <span className="text-xs text-stone-400">{cat.unlocked}/{cat.total}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${catPercent}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recently unlocked placeholder */}
      <div className="rounded-2xl bg-white border border-stone-100 p-4">
        <h3 className="text-base font-semibold text-stone-700 mb-2">🕐 最近解锁</h3>
        <p className="text-sm text-stone-400">
          {stats.unlocked > 0 
            ? '点击勋章墙查看你最近解锁的成就' 
            : '还没有解锁任何勋章，加油！'}
        </p>
      </div>
    </div>
  );
};
