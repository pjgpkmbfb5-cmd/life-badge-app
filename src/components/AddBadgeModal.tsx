import React from 'react';
import type { BadgeCategory, BadgeTier } from '../data/badges';
import { CATEGORIES } from '../data/badges';

interface AddBadgeModalProps {
  onClose: () => void;
  onAdd: (badge: { name: string; description: string; category: BadgeCategory; tier: BadgeTier; icon: string; criteria: string }) => void;
}

const EMOJIS = ['🎯', '🏆', '⭐', '🌟', '💫', '🔥', '💪', '🎓', '📚', '💼', '💰', '❤️', '🎨', '✈️', '🏠', '🚀', '👑', '💎', '🎖️', '🏅', '🌈', '🌍', '💡', '🎵', '📷', '🐾', '🌱', '🎭', '⚡', '🦋'];

export const AddBadgeModal: React.FC<AddBadgeModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [criteria, setCriteria] = React.useState('');
  const [category, setCategory] = React.useState<BadgeCategory>('learning');
  const [tier, setTier] = React.useState<BadgeTier>('bronze');
  const [icon, setIcon] = React.useState('🎯');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !criteria.trim()) return;
    onAdd({ name: name.trim(), description: description.trim(), category, tier, icon, criteria: criteria.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 modal-backdrop" />
      
      <div
        className="relative bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-100 p-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-stone-800">✨ 创建自定义勋章</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 hover:bg-stone-200 transition-colors">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Icon picker */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-2">勋章图标</label>
            <div className="flex flex-wrap gap-2">
              {EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all ${
                    icon === emoji ? 'bg-stone-800 scale-110 ring-2 ring-stone-300' : 'bg-stone-100 hover:bg-stone-200'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">勋章名称 *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="例如：第一次做饭"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400 transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">勋章描述 *</label>
            <input
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="简短描述这个成就的意义"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400 transition-colors"
              required
            />
          </div>

          {/* Criteria */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">解锁条件 *</label>
            <input
              type="text"
              value={criteria}
              onChange={e => setCriteria(e.target.value)}
              placeholder="具体需要达到什么条件"
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400 transition-colors"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">分类</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as BadgeCategory)}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-stone-400 transition-colors bg-white"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.key} value={cat.key}>{cat.icon} {cat.label}</option>
              ))}
            </select>
          </div>

          {/* Tier */}
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">等级</label>
            <div className="grid grid-cols-4 gap-2">
              {(['bronze', 'silver', 'gold', 'diamond'] as BadgeTier[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  className={`py-2.5 rounded-xl text-xs font-medium transition-all border ${
                    tier === t
                      ? 'bg-stone-800 text-white border-stone-800 shadow-md'
                      : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  {{ bronze: '🥉青铜', silver: '🥈白银', gold: '🥇黄金', diamond: '💠钻石' }[t]}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-stone-800 text-white text-sm font-semibold hover:bg-stone-700 transition-colors shadow-md mt-2"
          >
            创建勋章 ✨
          </button>
        </form>
      </div>
    </div>
  );
};
