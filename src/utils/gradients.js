export const GRADIENTS = {
  'none': { label: '无渐变', css: 'transparent' },
  'sunset': {
    label: '日落',
    css: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #ff9ff3 100%)',
  },
  'ocean': {
    label: '海洋',
    css: 'linear-gradient(135deg, #0abde3 0%, #48dbfb 30%, #0abde3 60%, #006994 100%)',
  },
  'forest': {
    label: '森林',
    css: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  },
  'neon-purple': {
    label: '霓虹紫',
    css: 'linear-gradient(135deg, #5f27cd 0%, #341f97 30%, #9b59b6 70%, #e056a0 100%)',
  },
  'warm-gold': {
    label: '暖金',
    css: 'linear-gradient(135deg, #f093fb 0%, #f5576c 33%, #fda085 66%, #f6d365 100%)',
  },
  'midnight': {
    label: '午夜蓝',
    css: 'linear-gradient(135deg, #0c0c2d 0%, #1a1a4e 50%, #2d1b69 100%)',
  },
  'mint': {
    label: '薄荷',
    css: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #d4fc79 100%)',
  },
  'custom': { label: '自定义', css: null },
};

export function buildCustomGradient(color1, color2, angle = 135) {
  return `linear-gradient(${angle}deg, ${color1} 0%, ${color2} 100%)`;
}
