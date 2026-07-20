import React from 'react';

export default function MobileFallback() {
  return (
    <div className="mobile-fallback">
      <div className="mobile-fallback-card">
        <div className="mobile-fallback-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="16" y="8" width="48" height="64" rx="8" stroke="currentColor" strokeWidth="2.5" />
            <rect x="26" y="18" width="28" height="36" rx="4" fill="currentColor" opacity="0.15" />
            <circle cx="40" cy="62" r="3" fill="currentColor" opacity="0.5" />
          </svg>
        </div>
        <h2>请在电脑上使用</h2>
        <p>截图美化器需要更大的屏幕空间来展示预览效果和编辑面板。</p>
        <p>请在桌面端浏览器打开此页面，体验完整功能。</p>
      </div>
    </div>
  );
}
