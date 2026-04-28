import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gh: {
          bg:      '#0d1117',
          card:    '#161b22',
          border:  '#30363d',
          text:    '#e6edf3',
          muted:   '#8b949e',
          blue:    '#58a6ff',
          green:   '#3fb950',
          red:     '#f85149',
          orange:  '#f0883e',
          purple:  '#a371f7',
          yellow:  '#d29922',
        },
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
