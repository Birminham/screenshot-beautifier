import React, { useState, useRef, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import UploadZone from './components/UploadZone';
import Canvas from './components/Canvas';
import FrameRenderer from './components/FrameRenderer';
import MobileFallback from './components/MobileFallback';

export default function App() {
  const [screenshotUrl, setScreenshotUrl] = useState(null);
  const [frameType, setFrameType] = useState('shadowcard');
  const [background, setBackground] = useState('ocean');
  const [customColor1, setCustomColor1] = useState('#667eea');
  const [customColor2, setCustomColor2] = useState('#764ba2');
  const [padding, setPadding] = useState(20);
  const [borderRadius, setBorderRadius] = useState(12);
  const [shadowIntensity, setShadowIntensity] = useState(30);
  const [watermarkText, setWatermarkText] = useState('');
  const [watermarkPosition, setWatermarkPosition] = useState('bottom-right');
  const [watermarkOpacity, setWatermarkOpacity] = useState(60);

  const canvasRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const shadow = useMemo(() => {
    if (shadowIntensity === 0) return 'none';
    return `0 ${(shadowIntensity / 100) * 20}px ${(shadowIntensity / 100) * 60}px rgba(0,0,0,${(shadowIntensity / 100) * 0.4})`;
  }, [shadowIntensity]);

  const frameElement = useMemo(() => {
    if (!screenshotUrl) return null;
    return (
      <FrameRenderer
        frameType={frameType}
        screenshotUrl={screenshotUrl}
        padding={padding}
        borderRadius={borderRadius}
        shadow={shadow}
      />
    );
  }, [screenshotUrl, frameType, padding, borderRadius, shadow]);

  const handleReset = () => {
    setScreenshotUrl(null);
    setFrameType('shadowcard');
    setBackground('ocean');
    setPadding(20);
    setBorderRadius(12);
    setShadowIntensity(30);
    setWatermarkText('');
    setWatermarkPosition('bottom-right');
    setWatermarkOpacity(60);
  };

  if (isMobile) {
    return <MobileFallback />;
  }

  return (
    <div className="app">
      <Sidebar
        screenshotUrl={screenshotUrl}
        frameType={frameType}
        onFrameChange={setFrameType}
        background={background}
        onBackgroundChange={setBackground}
        customColor1={customColor1}
        customColor2={customColor2}
        onCustomColor1={setCustomColor1}
        onCustomColor2={setCustomColor2}
        padding={padding}
        onPaddingChange={setPadding}
        borderRadius={borderRadius}
        onBorderRadiusChange={setBorderRadius}
        shadowIntensity={shadowIntensity}
        onShadowIntensityChange={setShadowIntensity}
        watermarkText={watermarkText}
        onWatermarkTextChange={setWatermarkText}
        watermarkPosition={watermarkPosition}
        onWatermarkPositionChange={setWatermarkPosition}
        watermarkOpacity={watermarkOpacity}
        onWatermarkOpacityChange={setWatermarkOpacity}
        canvasRef={canvasRef}
        onReset={handleReset}
      />
      <main className="main">
        {screenshotUrl ? (
          <Canvas
            canvasRef={canvasRef}
            screenshotUrl={screenshotUrl}
            frameType={frameType}
            background={background}
            customColor1={customColor1}
            customColor2={customColor2}
            padding={padding}
            borderRadius={borderRadius}
            shadowIntensity={shadowIntensity}
            watermarkText={watermarkText}
            watermarkPosition={watermarkPosition}
            watermarkOpacity={watermarkOpacity}
            frameElement={frameElement}
          />
        ) : (
          <div className="main-empty">
            <UploadZone onImageLoaded={setScreenshotUrl} />
          </div>
        )}
      </main>
    </div>
  );
}
