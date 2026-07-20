import React from 'react';

export default function BrowserFrame({ children, shadow }) {
  return (
    <div className="frame-browser" style={{ boxShadow: shadow }}>
      <div className="browser-titlebar">
        <div className="browser-dots">
          <span className="browser-dot dot-red" />
          <span className="browser-dot dot-yellow" />
          <span className="browser-dot dot-green" />
        </div>
        <div className="browser-omnibox">
          <svg className="browser-omnibox-lock" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="2.5" y="6" width="9" height="6.5" rx="1.5" fill="#5f6368"/>
            <path d="M4.5 6V4.5C4.5 3.1 5.6 2 7 2C8.4 2 9.5 3.1 9.5 4.5V6" stroke="#5f6368" strokeWidth="1.3" fill="none"/>
          </svg>
          <span className="browser-url">https://example.com/screenshot</span>
          <svg className="browser-omnibox-star" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L8.8 5.2L13 5.8L10 9L10.8 13.2L7 11.2L3.2 13.2L4 9L1 5.8L5.2 5.2L7 1Z" fill="#5f6368"/>
          </svg>
        </div>
        <div className="browser-menu-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="3" r="1.2" fill="#5f6368"/>
            <circle cx="8" cy="8" r="1.2" fill="#5f6368"/>
            <circle cx="8" cy="13" r="1.2" fill="#5f6368"/>
          </svg>
        </div>
      </div>
      <div className="browser-content">
        {children}
      </div>
    </div>
  );
}
