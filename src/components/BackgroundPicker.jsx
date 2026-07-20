import React from 'react';
import { GRADIENTS, buildCustomGradient } from '../utils/gradients';

export default function BackgroundPicker({
  selected,
  onSelect,
  customColor1,
  customColor2,
  onCustomColor1,
  onCustomColor2,
}) {
  const presetKeys = Object.keys(GRADIENTS).filter((k) => k !== 'custom');

  return (
    <div className="control-group">
      <label className="control-label">背景</label>
      <div className="bg-grid">
        {presetKeys.map((key) => {
          const g = GRADIENTS[key];
          const isSelected = selected === key;
          const isNone = key === 'none';
          return (
            <button
              key={key}
              className={`bg-swatch ${isSelected ? 'bg-swatch--active' : ''}`}
              onClick={() => onSelect(key)}
              title={g.label}
            >
              <span
                className="bg-swatch-color"
                style={
                  isNone
                    ? {
                        background: `repeating-conic-gradient(#d0d0d0 0% 25%, #f0f0f0 0% 50%) 50% / 10px 10px`,
                      }
                    : { background: g.css }
                }
              />
              <span className="bg-swatch-label">{g.label}</span>
            </button>
          );
        })}
      </div>
      <div className="custom-gradient-row" style={{ marginTop: 8 }}>
        <input
          type="color"
          value={customColor1}
          onChange={(e) => onCustomColor1(e.target.value)}
          className="color-picker"
          title="自定义颜色 1"
        />
        <span style={{ color: '#94a3b8', fontSize: 14 }}>→</span>
        <input
          type="color"
          value={customColor2}
          onChange={(e) => onCustomColor2(e.target.value)}
          className="color-picker"
          title="自定义颜色 2"
        />
        <button
          className={`bg-swatch ${selected === 'custom' ? 'bg-swatch--active' : ''}`}
          style={{ marginLeft: 8, flex: 1, maxWidth: 90 }}
          onClick={() => onSelect('custom')}
        >
          <span
            className="bg-swatch-color"
            style={{
              background: buildCustomGradient(customColor1, customColor2),
            }}
          />
          <span className="bg-swatch-label">自定义</span>
        </button>
      </div>
    </div>
  );
}
