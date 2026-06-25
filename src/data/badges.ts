export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'diamond';

export interface Badge {
  id: string;
  name: string;
  description: string;
  category: BadgeCategory;
  tier: BadgeTier;
  icon: string; // emoji
  criteria: string;
  unlockedAt?: string;
  isCustom?: boolean;
}

export type BadgeCategory = 
  | 'learning'    // 学习成长
  | 'career'      // 事业成就
  | 'health'      // 健康生活
  | 'travel'      // 旅行探索
  | 'relationship'// 人际关系
  | 'finance'     // 财富管理
  | 'hobby'       // 兴趣爱好
  | 'breakthrough';// 自我突破

export interface CategoryInfo {
  key: BadgeCategory;
  label: string;
  icon: string;
  color: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { key: 'learning', label: '学习成长', icon: '🎓', color: '#6366F1' },
  { key: 'career', label: '事业成就', icon: '💼', color: '#3B82F6' },
  { key: 'health', label: '健康生活', icon: '💪', color: '#10B981' },
  { key: 'travel', label: '旅行探索', icon: '✈️', color: '#F59E0B' },
  { key: 'relationship', label: '人际关系', icon: '❤️', color: '#EC4899' },
  { key: 'finance', label: '财富管理', icon: '💰', color: '#14B8A6' },
  { key: 'hobby', label: '兴趣爱好', icon: '🎨', color: '#8B5CF6' },
  { key: 'breakthrough', label: '自我突破', icon: '🌟', color: '#F97316' },
];

export const TIER_LABELS: Record<BadgeTier, string> = {
  bronze: '青铜',
  silver: '白银',
  gold: '黄金',
  diamond: '钻石',
};

export const TIER_COLORS: Record<BadgeTier, { bg: string; border: string; text: string; gradient: string }> = {
  bronze: { 
    bg: '#FFF7ED', border: '#FDBA74', text: '#9A3412',
    gradient: 'from-amber-600 to-amber-800' 
  },
  silver: { 
    bg: '#F8FAFC', border: '#94A3B8', text: '#475569',
    gradient: 'from-slate-400 to-slate-600' 
  },
  gold: { 
    bg: '#FFFBEB', border: '#FCD34D', text: '#92400E',
    gradient: 'from-yellow-400 to-yellow-600' 
  },
  diamond: { 
    bg: '#F0F9FF', border: '#7DD3FC', text: '#075985',
    gradient: 'from-cyan-300 to-blue-500' 
  },
};
