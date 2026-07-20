import React from 'react';

export default function MacFrame({ children, shadow }) {
  return (
    <div className="frame-mac" style={{ boxShadow: shadow }}>
      <div className="mac-titlebar">
        <div className="mac-traffic-lights">
          <span className="mac-dot mac-red" />
          <span className="mac-dot mac-yellow" />
          <span className="mac-dot mac-green" />
        </div>
        <div className="mac-addressbar">
          <div className="mac-lock-icon">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="2" y="5" width="8" height="6" rx="1" fill="#34c759" />
              <path d="M4 5V3.5C4 2.4 4.9 1.5 6 1.5C7.1 1.5 8 2.4 8 3.5V5" stroke="#34c759" strokeWidth="1.2" fill="none" />
            </svg>
          </div>
          <span className="mac-url-text">app.screenshot.beautifier</span>
        </div>
        <div className="mac-toolbar-icons">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 5L2 8L4 11" stroke="#999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 5L14 8L12 11" stroke="#999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 3L7 13" stroke="#999" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
      <div className="mac-content">
        {children}
      </div>
    </div>
  );
}
