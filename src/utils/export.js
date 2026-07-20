import html2canvas from 'html2canvas';

export async function exportPNG(element, scale = 2) {
  if (!element) return;
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
  });
  const link = document.createElement('a');
  const ts = Date.now();
  link.download = `beautified-${ts}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function copyToClipboard(element, scale = 2) {
  if (!element) return;
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
  });
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });
}
