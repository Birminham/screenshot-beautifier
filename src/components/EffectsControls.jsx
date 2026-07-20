import React from 'react';

export default function EffectsControls({
  padding,
  onPaddingChange,
  borderRadius,
  onBorderRadiusChange,
  shadowIntensity,
  onShadowIntensityChange,
}) {
  return (
    <div className="control-group">
      <label className="control-label">效果调节</label>

      <div className="slider-row">
        <div className="slider-header">
          <span>内边距</span>
          <span className="slider-value">{padding}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={padding}
          onChange={(e) => onPaddingChange(Number(e.target.value))}
          className="slider"
        />
      </div>

      <div className="slider-row">
        <div className="slider-header">
          <span>圆角</span>
          <span className="slider-value">{borderRadius}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="48"
          value={borderRadius}
          onChange={(e) => onBorderRadiusChange(Number(e.target.value))}
          className="slider"
        />
      </div>

      <div className="slider-row">
        <div className="slider-header">
          <span>阴影强度</span>
          <span className="slider-value">{shadowIntensity}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={shadowIntensity}
          onChange={(e) => onShadowIntensityChange(Number(e.target.value))}
          className="slider"
        />
      </div>
    </div>
  );
}
