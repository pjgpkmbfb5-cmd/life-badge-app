import React from 'react';
import type { Badge, BadgeTier } from '../data/badges';
import { TIER_COLORS, TIER_LABELS } from '../data/badges';

interface BadgeCardProps {
  badge: Badge;
  isUnlocked: boolean;
  isAnimating: boolean;
  onClick: () => void;
}

const tierSparkleColors: Record<BadgeTier, string> = {
  bronze: '#FDBA74',
  silver: '#CBD5E1',
  gold: '#FCD34D',
  diamond: '#67E8F9',
};

export const BadgeCard: React.FC<BadgeCardProps> = ({ badge, isUnlocked, isAnimating, onClick }) => {
  const tierColor = TIER_COLORS[badge.tier];

  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer select-none
        transition-all duration-300 ease-out
        hover:scale-105 active:scale-95
        ${isAnimating ? 'animate-unlock-pop' : ''}
      `}
      style={{ width: '100%', aspectRatio: '0.85' }}
    >
      {/* Shield shape */}
      <svg
        viewBox="0 0 120 140"
        className="w-full h-full drop-shadow-lg"
        style={{ filter: isUnlocked ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.12))' : 'drop-shadow(0 2px 6px rgba(0,0,0,0.08)) grayscale(1)' }}
      >
        <defs>
          <linearGradient id={`grad-${badge.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isUnlocked ? tierColor.border : '#D1D5DB'} />
            <stop offset="100%" stopColor={isUnlocked ? tierColor.text : '#9CA3AF'} />
          </linearGradient>
          <linearGradient id={`bg-${badge.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isUnlocked ? tierColor.bg : '#F3F4F6'} stopOpacity="1" />
            <stop offset="100%" stopColor={isUnlocked ? tierColor.bg : '#E5E7EB'} stopOpacity="0.6" />
          </linearGradient>
          <filter id={`glow-${badge.id}`}>
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Sparkle for diamond tier */}
          {badge.tier === 'diamond' && isUnlocked && (
            <radialGradient id={`sparkle-${badge.id}`}>
              <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#67E8F9" stopOpacity="0" />
            </radialGradient>
          )}
        </defs>

        {/* Shield shape */}
        <path
          d="M60 4 L110 18 L110 70 Q110 120 60 134 Q10 120 10 70 L10 18 Z"
          fill={`url(#bg-${badge.id})`}
          stroke={`url(#grad-${badge.id})`}
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />

        {/* Shield inner border for unlocked */}
        {isUnlocked && (
          <path
            d="M60 12 L102 26 L102 68 Q102 112 60 126 Q18 112 18 68 L18 26 Z"
            fill="none"
            stroke={tierColor.border}
            strokeWidth="0.8"
            strokeDasharray="3 3"
            opacity="0.5"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {/* Shield crest line */}
        <path
          d="M60 4 L60 134"
          stroke={isUnlocked ? tierColor.border : '#D1D5DB'}
          strokeWidth="0.5"
          opacity="0.2"
          vectorEffect="non-scaling-stroke"
        />

        {/* Badge icon - large emoji */}
        <text
          x="60"
          y={isUnlocked ? "55" : "58"}
          textAnchor="middle"
          fontSize={isUnlocked ? "36" : "32"}
          opacity={isUnlocked ? "1" : "0.3"}
        >
          {isUnlocked ? badge.icon : '🔒'}
        </text>

        {/* Tier badge */}
        <g transform="translate(60, 88)">
          <rect
            x={isUnlocked ? "-18" : "-14"}
            y="-8"
            width={isUnlocked ? "36" : "28"}
            height="16"
            rx="8"
            fill={isUnlocked ? tierColor.border : '#D1D5DB'}
            opacity={isUnlocked ? "0.9" : "0.4"}
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fill="white"
          >
            {TIER_LABELS[badge.tier]}
          </text>
        </g>

        {/* Badge name */}
        <text
          x="60"
          y={isUnlocked ? "115" : "112"}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill={isUnlocked ? tierColor.text : '#9CA3AF'}
          textLength="80"
          lengthAdjust="spacingAndGlyphs"
        >
          {badge.name}
        </text>

        {/* Unlock date badge */}
        {isUnlocked && badge.unlockedAt && (
          <g transform="translate(60, 128)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fontSize="7"
              fill={tierColor.border}
              opacity="0.7"
            >
              {new Date(badge.unlockedAt).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
            </text>
          </g>
        )}

        {/* Diamond sparkle effect */}
        {badge.tier === 'diamond' && isUnlocked && (
          <circle cx="30" cy="30" r="6" fill={tierSparkleColors.diamond} opacity="0.3">
            <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
        )}
      </svg>

      {/* Unlock animation glow overlay */}
      {isAnimating && (
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${tierSparkleColors[badge.tier]}33 0%, transparent 70%)`,
            animation: 'unlock-glow 1.5s ease-out forwards',
          }}
        />
      )}
    </div>
  );
};
