import React from 'react';
import type { BadgeCategory } from '../data/badges';
import { CATEGORIES } from '../data/badges';

interface CategoryFilterProps {
  selected: BadgeCategory | 'all';
  onSelect: (cat: BadgeCategory | 'all') => void;
  counts: Record<string, { total: number; unlocked: number }>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onSelect, counts }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 px-1 no-scrollbar">
      <button
        onClick={() => onSelect('all')}
        className={`
          flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium
          transition-all duration-200 whitespace-nowrap
          ${selected === 'all'
            ? 'bg-stone-800 text-white shadow-md'
            : 'bg-white text-stone-500 border border-stone-200 hover:border-stone-300 hover:text-stone-700'
          }
        `}
      >
        🏆 全部
        <span className="ml-1.5 text-xs opacity-70">
          {counts.all?.unlocked || 0}/{counts.all?.total || 0}
        </span>
      </button>
      {CATEGORIES.map(cat => {
        const c = counts[cat.key];
        return (
          <button
            key={cat.key}
            onClick={() => onSelect(cat.key)}
            className={`
              flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium
              transition-all duration-200 whitespace-nowrap
              ${selected === cat.key
                ? 'text-white shadow-md'
                : 'bg-white text-stone-500 border border-stone-200 hover:border-stone-300 hover:text-stone-700'
              }
            `}
            style={selected === cat.key ? { backgroundColor: cat.color } : undefined}
          >
            {cat.icon} {cat.label}
            {c && (
              <span className="ml-1.5 text-xs opacity-70">
                {c.unlocked}/{c.total}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
