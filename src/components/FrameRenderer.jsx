import React from 'react';
import IPhoneFrame from '../frames/IPhoneFrame';
import MacFrame from '../frames/MacFrame';
import BrowserFrame from '../frames/BrowserFrame';
import NoFrame from '../frames/NoFrame';
import ShadowCard from '../frames/ShadowCard';

export default function FrameRenderer({
  frameType,
  screenshotUrl,
  padding,
  borderRadius,
  shadow,
  children, // watermark overlay
}) {
  if (!screenshotUrl) return null;

  const img = (
    <img
      src={screenshotUrl}
      alt="截图"
      style={{
        display: 'block',
        width: '100%',
        height: 'auto',
      }}
      crossOrigin="anonymous"
    />
  );

  const innerStyle = {
    padding: `${padding}px`,
    borderRadius: `${borderRadius}px`,
  };

  const FrameContent = () => {
    const inner = <div style={innerStyle}>{img}</div>;
    switch (frameType) {
      case 'iphone':
        return <IPhoneFrame shadow={shadow}>{inner}</IPhoneFrame>;
      case 'mac':
        return <MacFrame shadow={shadow}>{inner}</MacFrame>;
      case 'browser':
        return <BrowserFrame shadow={shadow}>{inner}</BrowserFrame>;
      case 'shadowcard':
        return <ShadowCard borderRadius={borderRadius} shadow={shadow}>{inner}</ShadowCard>;
      case 'none':
      default:
        return (
          <NoFrame borderRadius={borderRadius} shadow={shadow}>
            {inner}
          </NoFrame>
        );
    }
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
      <FrameContent />
      {children}
    </div>
  );
}
