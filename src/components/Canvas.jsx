import React from 'react';
import { GRADIENTS, buildCustomGradient } from '../utils/gradients';

export default function Canvas({
  canvasRef,
  screenshotUrl,
  frameType,
  background,
  customColor1,
  customColor2,
  padding,
  borderRadius,
  shadowIntensity,
  watermarkText,
  watermarkPosition,
  watermarkOpacity,
  frameElement, // the rendered frame
}) {
  const bgStyle = React.useMemo(() => {
    if (background === 'custom') {
      return buildCustomGradient(customColor1, customColor2);
    }
    if (background === 'none') {
      return 'transparent';
    }
    return GRADIENTS[background]?.css || 'transparent';
  }, [background, customColor1, customColor2]);

  const shadowCSS =
    shadowIntensity > 0
      ? `0 ${(shadowIntensity / 100) * 20}px ${(shadowIntensity / 100) * 60}px rgba(0,0,0,${(shadowIntensity / 100) * 0.4})`
      : 'none';

  const wmStyle = React.useMemo(() => {
    const base = {
      position: 'absolute',
      color: `rgba(255,255,255,${watermarkOpacity / 100})`,
      fontSize: '14px',
      fontWeight: 600,
      textShadow: '0 1px 4px rgba(0,0,0,0.5)',
      pointerEvents: 'none',
      zIndex: 10,
      whiteSpace: 'nowrap',
    };
    switch (watermarkPosition) {
      case 'bottom-center':
        return { ...base, bottom: 24, left: '50%', transform: 'translateX(-50%)' };
      case 'center':
        return { ...base, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '24px' };
      case 'bottom-right':
      default:
        return { ...base, bottom: 24, right: 24 };
    }
  }, [watermarkPosition, watermarkOpacity]);

  return (
    <div className="canvas-area" ref={canvasRef}>
      <div
        className="canvas-bg"
        style={{
          background: bgStyle,
          padding: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 200,
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block' }}>
          {frameElement}
          {watermarkText && (
            <div style={wmStyle}>{watermarkText}</div>
          )}
        </div>
      </div>
    </div>
  );
}
