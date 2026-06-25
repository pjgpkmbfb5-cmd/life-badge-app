import React from 'react';

interface ProfileTabProps {
  unlocked: number;
  total: number;
  onReset: () => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ unlocked, total, onReset }) => {
  const [showConfirm, setShowConfirm] = React.useState(false);

  return (
    <div className="px-4 sm:px-6 py-6 pb-24 space-y-5">
      {/* User card */}
      <div className="bg-white rounded-3xl p-6 border border-stone-100 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mb-3">
          <span className="text-4xl">🛡️</span>
        </div>
        <h2 className="text-lg font-bold text-stone-800">勋章收藏家</h2>
        <p className="text-sm text-stone-400 mt-1">
          已解锁 <span className="font-semibold text-amber-600">{unlocked}</span> / {total} 枚勋章
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-100 text-center">
          <span className="text-2xl">🏆</span>
          <p className="text-lg font-bold text-stone-800 mt-1">{total}</p>
          <p className="text-xs text-stone-400">总计</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-100 text-center">
          <span className="text-2xl">✨</span>
          <p className="text-lg font-bold text-amber-600 mt-1">{unlocked}</p>
          <p className="text-xs text-stone-400">已解锁</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-100 text-center">
          <span className="text-2xl">🔒</span>
          <p className="text-lg font-bold text-stone-400 mt-1">{total - unlocked}</p>
          <p className="text-xs text-stone-400">待解锁</p>
        </div>
      </div>

      {/* About */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="px-4 py-3 border-b border-stone-50">
          <h3 className="text-sm font-semibold text-stone-700">📋 关于</h3>
        </div>
        <div className="px-4 py-3">
          <p className="text-sm text-stone-500 leading-relaxed">
            人生成就勋章是一个帮助你记录和庆祝人生里程碑的工具。每一个勋章都代表着你生命中的一次重要成就——无论大小。
          </p>
          <p className="text-sm text-stone-400 mt-2">
            你的数据保存在浏览器本地，不会上传到任何服务器。
          </p>
        </div>
      </div>

      {/* Features list */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="px-4 py-3 border-b border-stone-50">
          <h3 className="text-sm font-semibold text-stone-700">✨ 功能特色</h3>
        </div>
        <div className="divide-y divide-stone-50">
          {[
            { icon: '🛡️', text: '盾牌形勋章，8大生活分类' },
            { icon: '🥇', text: '青铜/白银/黄金/钻石四等级' },
            { icon: '🔍', text: '搜索与分类筛选' },
            { icon: '📊', text: '进度统计与可视化' },
            { icon: '📤', text: '一键分享成就到社交平台' },
            { icon: '✨', text: '解锁特效动画' },
            { icon: '📱', text: '手机与电脑完美适配' },
            { icon: '➕', text: '自定义创建专属勋章' },
          ].map((item, i) => (
            <div key={i} className="px-4 py-2.5 flex items-center gap-3">
              <span className="text-base">{item.icon}</span>
              <span className="text-sm text-stone-600">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reset */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        <div className="px-4 py-3">
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full text-left text-sm text-red-400 hover:text-red-500 transition-colors"
            >
              🗑️ 重置所有数据
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-red-600 font-medium">⚠️ 此操作不可撤销</p>
              <p className="text-xs text-stone-400">将清除所有已解锁的勋章进度和自定义勋章</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => { onReset(); setShowConfirm(false); }}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition-colors"
                >
                  确认重置
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 rounded-xl bg-stone-100 text-stone-500 text-xs font-medium hover:bg-stone-200 transition-colors"
                >
                  取消
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-stone-300 pb-4">
        人生成就勋章 v1.0 · 数据存储于本地
      </p>
    </div>
  );
};
