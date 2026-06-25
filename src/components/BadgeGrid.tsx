import React from 'react';
import type { Badge } from '../data/badges';
import { BadgeCard } from './BadgeCard';

interface BadgeGridProps {
  badges: Badge[];
  isUnlocked: (id: string) => boolean;
  unlockAnimation: string | null;
  onBadgeClick: (badge: Badge) => void;
}

export const BadgeGrid: React.FC<BadgeGridProps> = ({
  badges, isUnlocked, unlockAnimation, onBadgeClick
}) => {
  if (badges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <span className="text-5xl mb-4">🏆</span>
        <p className="text-stone-400 text-sm">没有找到匹配的勋章</p>
        <p className="text-stone-300 text-xs mt-1">试试更换筛选条件或创建新的勋章</p>
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-4 pb-24">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
        {badges.map(badge => (
          <BadgeCard
            key={badge.id}
            badge={badge}
            isUnlocked={isUnlocked(badge.id)}
            isAnimating={unlockAnimation === badge.id}
            onClick={() => onBadgeClick(badge)}
          />
        ))}
      </div>
    </div>
  );
};
