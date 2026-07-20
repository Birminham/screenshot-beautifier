import React, { useState } from 'react';
import { exportPNG, copyToClipboard } from '../utils/export';

export default function ExportPanel({ canvasRef }) {
  const [scale, setScale] = useState(2);
  const [exporting, setExporting] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleExport = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      await exportPNG(canvasRef.current, scale);
    } catch (e) {
      alert('导出失败：' + e.message);
    }
    setExporting(false);
  };

  const handleCopy = async () => {
    if (!canvasRef.current) return;
    setCopying(true);
    try {
      await copyToClipboard(canvasRef.current, scale);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      alert('复制失败：' + e.message + '（可能需要 HTTPS 环境）');
    }
    setCopying(false);
  };

  return (
    <div className="control-group">
      <label className="control-label">导出</label>
      <div className="scale-toggle">
        <span className="scale-label">分辨率</span>
        <div className="scale-buttons">
          {[1, 2, 3].map((s) => (
            <button
              key={s}
              className={`scale-btn ${scale === s ? 'scale-btn--active' : ''}`}
              onClick={() => setScale(s)}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
      <button
        className="btn btn-primary"
        onClick={handleExport}
        disabled={exporting}
      >
        {exporting ? '导出中...' : '📥 导出 PNG'}
      </button>
      <button
        className="btn btn-secondary"
        onClick={handleCopy}
        disabled={copying}
      >
        {copied ? '✅ 已复制' : copying ? '复制中...' : '📋 复制到剪贴板'}
      </button>
    </div>
  );
}
