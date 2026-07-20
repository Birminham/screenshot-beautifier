import React from 'react';

export default function NoFrame({ children, borderRadius, shadow }) {
  return (
    <div
      className="frame-none"
      style={{
        borderRadius: `${borderRadius}px`,
        boxShadow: shadow,
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}
