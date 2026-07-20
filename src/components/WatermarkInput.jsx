import React from 'react';

const POSITIONS = [
  { id: 'bottom-right', label: '右下角' },
  { id: 'bottom-center', label: '底部居中' },
  { id: 'center', label: '正中央' },
];

export default function WatermarkInput({
  text,
  onTextChange,
  position,
  onPositionChange,
  opacity,
  onOpacityChange,
}) {
  return (
    <div className="control-group">
      <label className="control-label">水印文字</label>
      <input
        type="text"
        className="text-input"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="输入水印文字（留空则不显示）"
      />
      {text && (
        <>
          <div className="watermark-positions">
            {POSITIONS.map((p) => (
              <button
                key={p.id}
                className={`wm-pos-btn ${position === p.id ? 'wm-pos-btn--active' : ''}`}
                onClick={() => onPositionChange(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="slider-row" style={{ marginTop: 8 }}>
            <div className="slider-header">
              <span>水印透明度</span>
              <span className="slider-value">{opacity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={opacity}
              onChange={(e) => onOpacityChange(Number(e.target.value))}
              className="slider"
            />
          </div>
        </>
      )}
    </div>
  );
}
