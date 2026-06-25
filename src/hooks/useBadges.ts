import { useState, useEffect, useCallback } from 'react';
import type { Badge, BadgeCategory, BadgeTier } from '../data/badges';
import { CATEGORIES } from '../data/badges';
import { DEFAULT_BADGES } from '../data/defaultBadges';

const STORAGE_KEY = 'life-badges-data';

interface BadgeState {
  badges: Badge[];
  unlockedIds: string[];
}

function loadState(): BadgeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Merge with default badges to ensure new defaults appear
      const savedBadges: Badge[] = parsed.badges || [];
      const savedIds = new Set(savedBadges.map((b: Badge) => b.id));
      const merged = [
        ...savedBadges,
        ...DEFAULT_BADGES.filter(b => !savedIds.has(b.id)),
      ];
      return {
        badges: merged,
        unlockedIds: parsed.unlockedIds || [],
      };
    }
  } catch (e) {
    console.error('Failed to load badges:', e);
  }
  return { badges: DEFAULT_BADGES, unlockedIds: [] };
}

function saveState(state: BadgeState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save badges:', e);
  }
}

export function useBadges() {
  const [state, setState] = useState<BadgeState>(loadState);
  const [selectedCategory, setSelectedCategory] = useState<BadgeCategory | 'all'>('all');
  const [selectedTier, setSelectedTier] = useState<BadgeTier | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [unlockAnimation, setUnlockAnimation] = useState<string | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const unlockBadge = useCallback((badgeId: string) => {
    setState(prev => {
      if (prev.unlockedIds.includes(badgeId)) return prev;
      const badge = prev.badges.find(b => b.id === badgeId);
      if (!badge) return prev;
      const updatedBadge = { ...badge, unlockedAt: new Date().toISOString() };
      const newBadges = prev.badges.map(b => b.id === badgeId ? updatedBadge : b);
      return {
        ...prev,
        badges: newBadges,
        unlockedIds: [...prev.unlockedIds, badgeId],
      };
    });
    setUnlockAnimation(badgeId);
    setTimeout(() => setUnlockAnimation(null), 2000);
  }, []);

  const lockBadge = useCallback((badgeId: string) => {
    setState(prev => {
      if (!prev.unlockedIds.includes(badgeId)) return prev;
      const badge = prev.badges.find(b => b.id === badgeId);
      if (!badge) return prev;
      const { unlockedAt, ...rest } = badge;
      const newBadges = prev.badges.map(b => b.id === badgeId ? rest : b);
      return {
        ...prev,
        badges: newBadges,
        unlockedIds: prev.unlockedIds.filter(id => id !== badgeId),
      };
    });
  }, []);

  const addCustomBadge = useCallback((badge: Omit<Badge, 'id' | 'isCustom'>) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newBadge: Badge = { ...badge, id, isCustom: true };
    setState(prev => ({
      ...prev,
      badges: [...prev.badges, newBadge],
    }));
  }, []);

  const deleteBadge = useCallback((badgeId: string) => {
    setState(prev => ({
      ...prev,
      badges: prev.badges.filter(b => b.id !== badgeId),
      unlockedIds: prev.unlockedIds.filter(id => id !== badgeId),
    }));
    if (selectedBadge?.id === badgeId) setSelectedBadge(null);
  }, [selectedBadge]);

  const resetAll = useCallback(() => {
    setState({ badges: DEFAULT_BADGES, unlockedIds: [] });
    setSelectedBadge(null);
  }, []);

  // Filtered badges
  const filteredBadges = state.badges.filter(b => {
    if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
    if (selectedTier !== 'all' && b.tier !== selectedTier) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return b.name.includes(q) || b.description.includes(q) || b.criteria.includes(q);
    }
    return true;
  });

  // Stats
  const stats = {
    total: state.badges.length,
    unlocked: state.unlockedIds.length,
    byCategory: CATEGORIES.map(cat => ({
      ...cat,
      total: state.badges.filter(b => b.category === cat.key).length,
      unlocked: state.badges.filter(b => b.category === cat.key && state.unlockedIds.includes(b.id)).length,
    })),
    byTier: ['bronze', 'silver', 'gold', 'diamond'] as BadgeTier[],
  };

  const isUnlocked = (id: string) => state.unlockedIds.includes(id);

  return {
    badges: filteredBadges,
    allBadges: state.badges,
    unlockedIds: state.unlockedIds,
    selectedCategory,
    setSelectedCategory,
    selectedTier,
    setSelectedTier,
    searchQuery,
    setSearchQuery,
    selectedBadge,
    setSelectedBadge,
    showAddModal,
    setShowAddModal,
    unlockAnimation,
    unlockBadge,
    lockBadge,
    addCustomBadge,
    deleteBadge,
    resetAll,
    stats,
    isUnlocked,
  };
}
