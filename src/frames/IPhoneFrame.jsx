import React from 'react';

export default function IPhoneFrame({ children, shadow }) {
  return (
    <div className="frame-iphone" style={{ boxShadow: shadow }}>
      <div className="iphone-notch">
        <div className="iphone-dynamic-island" />
      </div>
      <div className="iphone-screen">
        {children}
      </div>
      <div className="iphone-bottom-bar" />
    </div>
  );
}
