import React from 'react';

const FRAMES = [
  { id: 'none', label: '无边框', icon: '⬜' },
  { id: 'shadowcard', label: '阴影卡片', icon: '🃏' },
  { id: 'iphone', label: 'iPhone 15 Pro', icon: '📱' },
  { id: 'mac', label: 'Mac Safari', icon: '💻' },
  { id: 'browser', label: '浏览器窗口', icon: '🌐' },
];

export default function FrameSelector({ selected, onSelect }) {
  return (
    <div className="control-group">
      <label className="control-label">设备外框</label>
      <div className="frame-grid">
        {FRAMES.map((f) => (
          <button
            key={f.id}
            className={`frame-option ${selected === f.id ? 'frame-option--active' : ''}`}
            onClick={() => onSelect(f.id)}
          >
            <span className="frame-option-icon">{f.icon}</span>
            <span className="frame-option-label">{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
