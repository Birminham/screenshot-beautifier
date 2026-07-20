import React, { useCallback, useRef } from 'react';

export default function UploadZone({ onImageLoaded }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = React.useState(false);

  const handleFile = useCallback(
    (file) => {
      if (!file || !file.type.match(/^image\/(png|jpeg|webp)$/)) {
        alert('仅支持 PNG、JPG、WebP 格式的图片');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        onImageLoaded(e.target.result);
      };
      reader.readAsDataURL(file);
    },
    [onImageLoaded]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
    e.target.value = '';
  };

  return (
    <div
      className={`upload-zone ${dragOver ? 'upload-zone--active' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleInputChange}
        style={{ display: 'none' }}
      />
      <div className="upload-icon">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="6" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="2" />
          <circle cx="17" cy="17" r="3" fill="currentColor" opacity="0.4" />
          <path d="M6 32L16 22L24 30L32 16L42 26V38C42 40.2 40.2 42 38 42H10C7.8 42 6 40.2 6 38V32Z" fill="currentColor" opacity="0.3" />
        </svg>
      </div>
      <p className="upload-title">拖拽截图到此处</p>
      <p className="upload-subtitle">或点击选择文件</p>
      <p className="upload-hint">支持 PNG、JPG、WebP 格式</p>
    </div>
  );
}
