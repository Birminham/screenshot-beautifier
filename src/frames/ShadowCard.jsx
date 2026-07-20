import React from 'react';

export default function ShadowCard({ children, borderRadius, shadow }) {
  return (
    <div
      className="frame-shadowcard"
      style={{
        borderRadius: `${borderRadius}px`,
        boxShadow: shadow,
        padding: '16px',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          borderRadius: `${Math.max(0, borderRadius - 4)}px`,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
}
