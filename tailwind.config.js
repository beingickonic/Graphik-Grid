/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8F6F2',
        surface: '#FFFFFF',
        muted: '#F1EFEA',
        ink: '#111111',
        'ink-secondary': '#666666',
        hairline: '#E5E2DA',
        cobalt: '#2F5BFF',
        'cobalt-hover': '#1A44E6',
        signal: '#FF5A1F',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        control: '8px',
        card: '8px',
        panel: '16px',
      },
      maxWidth: {
        content: '1440px',
      },
      spacing: {
        'gutter-mobile': '1rem',
        'gutter-desktop': '3rem',
      },
      boxShadow: {
        card: '0 2px 10px -2px rgba(17, 17, 17, 0.04), 0 1px 3px 0 rgba(17, 17, 17, 0.03)',
        'card-hover':
          '0 10px 24px -6px rgba(47, 91, 255, 0.14), 0 4px 10px -2px rgba(47, 91, 255, 0.06)',
        'input-focus': '0 0 0 3px rgba(47, 91, 255, 0.16)',
      },
    },
  },
  plugins: [],
};

