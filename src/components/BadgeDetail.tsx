import React, { useEffect, useRef } from 'react';
import type { Badge, BadgeTier } from '../data/badges';
import { TIER_COLORS, TIER_LABELS, CATEGORIES } from '../data/badges';

interface BadgeDetailProps {
  badge: Badge;
  isUnlocked: boolean;
  onClose: () => void;
  onUnlock: () => void;
  onLock: () => void;
  onDelete: () => void;
}

const tierShineColors: Record<BadgeTier, string[]> = {
  bronze: ['#FDBA74', '#F97316', '#9A3412'],
  silver: ['#CBD5E1', '#94A3B8', '#475569'],
  gold: ['#FDE68A', '#FCD34D', '#B45309'],
  diamond: ['#67E8F9', '#06B6D4', '#0E7490'],
};

export const BadgeDetail: React.FC<BadgeDetailProps> = ({
  badge, isUnlocked, onClose, onUnlock, onLock, onDelete
}) => {
  const [showConfetti, setShowConfetti] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const category = CATEGORIES.find(c => c.key === badge.category);
  const tierColor = TIER_COLORS[badge.tier];
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Confetti particles for unlock
  useEffect(() => {
    if (!showConfetti || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const colors = tierShineColors[badge.tier];
    const particles: Array<{ x: number; y: number; vx: number; vy: number; color: string; size: number; life: number }> = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.8) * 6 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 4 + 2,
        life: 1,
      });
    }

    let frame: number;
    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1;
        p.life -= 0.015;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      });
      if (alive) {
        frame = requestAnimationFrame(animate);
      }
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [showConfetti, badge.tier]);

  const handleUnlock = () => {
    setShowConfetti(true);
    onUnlock();
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleShare = async () => {
    const text = `🏆 我解锁了「${badge.name}」成就勋章！\n${badge.description}\n${isUnlocked ? `📅 ${new Date(badge.unlockedAt!).toLocaleDateString('zh-CN')}` : '🔒 尚未解锁'}\n\n#人生成就勋章`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `人生成就勋章 - ${badge.name}`,
          text,
        });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Final fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 modal-backdrop" />
      
      {/* Confetti canvas */}
      {showConfetti && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10 pointer-events-none"
        />
      )}

      <div
        className="relative bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-stone-400 hover:bg-white hover:text-stone-600 transition-colors"
        >
          ✕
        </button>

        {/* Hero banner */}
        <div
          className="relative flex flex-col items-center pt-8 pb-6 px-4"
          style={{ background: `linear-gradient(135deg, ${isUnlocked ? tierColor.bg : '#F3F4F6'}, ${isUnlocked ? tierColor.border + '20' : '#E5E7EB'})` }}
        >
          {/* Big badge icon */}
          <div className={`
            w-20 h-20 rounded-full flex items-center justify-center mb-4
            ${isUnlocked ? 'bg-white shadow-lg' : 'bg-stone-100'}
            ${isUnlocked ? `ring-4 ring-${badge.tier}-300/30` : ''}
            transition-all duration-300
          `}>
            <span className="text-4xl" style={{ filter: isUnlocked ? 'none' : 'grayscale(1) opacity(0.4)' }}>
              {isUnlocked ? badge.icon : '🔒'}
            </span>
          </div>

          {/* Badge name */}
          <h2 className={`text-xl font-bold mb-1 ${isUnlocked ? 'text-stone-800' : 'text-stone-400'}`}>
            {badge.name}
          </h2>

          {/* Tier badge */}
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{ backgroundColor: isUnlocked ? tierColor.border : '#D1D5DB' }}
          >
            {{ bronze: '🥉 青铜', silver: '🥈 白银', gold: '🥇 黄金', diamond: '💠 钻石' }[badge.tier]}
          </span>
        </div>

        {/* Detail content */}
        <div className="px-5 py-4 space-y-3">
          {/* Description */}
          <div className="bg-stone-50 rounded-2xl p-4">
            <p className="text-sm text-stone-600 leading-relaxed">{badge.description}</p>
          </div>

          {/* Info rows */}
          <div className="grid grid-cols-2 gap-3">
            {/* Category */}
            <div className="bg-stone-50 rounded-xl p-3">
              <p className="text-xs text-stone-400 mb-1">分类</p>
              <p className="text-sm font-medium text-stone-700">
                {category?.icon} {category?.label}
              </p>
            </div>

            {/* Criteria */}
            <div className="bg-stone-50 rounded-xl p-3">
              <p className="text-xs text-stone-400 mb-1">解锁条件</p>
              <p className="text-sm font-medium text-stone-700">{badge.criteria}</p>
            </div>
          </div>

          {/* Unlock date */}
          {isUnlocked && badge.unlockedAt && (
            <div className="bg-stone-50 rounded-xl p-3">
              <p className="text-xs text-stone-400 mb-1">解锁日期</p>
              <p className="text-sm font-medium text-stone-700">
                📅 {new Date(badge.unlockedAt).toLocaleDateString('zh-CN', { 
                  year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                })}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-5 py-4 border-t border-stone-100 flex gap-3">
          {isUnlocked ? (
            <>
              <button
                onClick={handleShare}
                className="flex-1 py-3 rounded-xl bg-stone-800 text-white text-sm font-semibold hover:bg-stone-700 transition-colors shadow-md active:scale-95"
              >
                {copied ? '✅ 已复制' : '📤 分享'}
              </button>
              <button
                onClick={onLock}
                className="flex-1 py-3 rounded-xl bg-stone-100 text-stone-500 text-sm font-medium hover:bg-stone-200 transition-colors active:scale-95"
              >
                🔒 取消解锁
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleUnlock}
                className="flex-1 py-3 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 animate-pulse-once"
                style={{ backgroundColor: tierColor.border }}
              >
                ✨ 解锁成就
              </button>
              <button
                onClick={handleShare}
                className="flex-1 py-3 rounded-xl bg-stone-100 text-stone-500 text-sm font-medium hover:bg-stone-200 transition-colors active:scale-95"
              >
                📤 分享
              </button>
            </>
          )}
        </div>

        {/* Delete custom badge */}
        {badge.isCustom && (
          <div className="px-5 pb-5 flex justify-center">
            <button
              onClick={onDelete}
              className="text-xs text-red-400 hover:text-red-500 transition-colors"
            >
              🗑️ 删除此勋章
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
