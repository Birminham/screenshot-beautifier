import React from 'react';
import BackgroundPicker from './BackgroundPicker';
import FrameSelector from './FrameSelector';
import EffectsControls from './EffectsControls';
import WatermarkInput from './WatermarkInput';
import ExportPanel from './ExportPanel';

export default function Sidebar({
  screenshotUrl,
  frameType,
  onFrameChange,
  background,
  onBackgroundChange,
  customColor1,
  customColor2,
  onCustomColor1,
  onCustomColor2,
  padding,
  onPaddingChange,
  borderRadius,
  onBorderRadiusChange,
  shadowIntensity,
  onShadowIntensityChange,
  watermarkText,
  onWatermarkTextChange,
  watermarkPosition,
  onWatermarkPositionChange,
  watermarkOpacity,
  onWatermarkOpacityChange,
  canvasRef,
  onReset,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">
          <span className="logo-icon">✨</span>
          截图美化器
        </h1>
        <p className="sidebar-subtitle">让每张截图都好看</p>
      </div>

      <div className="sidebar-controls">
        <FrameSelector selected={frameType} onSelect={onFrameChange} />

        <BackgroundPicker
          selected={background}
          onSelect={onBackgroundChange}
          customColor1={customColor1}
          customColor2={customColor2}
          onCustomColor1={onCustomColor1}
          onCustomColor2={onCustomColor2}
        />

        <EffectsControls
          padding={padding}
          onPaddingChange={onPaddingChange}
          borderRadius={borderRadius}
          onBorderRadiusChange={onBorderRadiusChange}
          shadowIntensity={shadowIntensity}
          onShadowIntensityChange={onShadowIntensityChange}
        />

        <WatermarkInput
          text={watermarkText}
          onTextChange={onWatermarkTextChange}
          position={watermarkPosition}
          onPositionChange={onWatermarkPositionChange}
          opacity={watermarkOpacity}
          onOpacityChange={onWatermarkOpacityChange}
        />

        <ExportPanel canvasRef={canvasRef} />

        {screenshotUrl && (
          <button className="btn btn-ghost" onClick={onReset} style={{ marginTop: 8 }}>
            🔄 重新上传
          </button>
        )}
      </div>
    </aside>
  );
}
