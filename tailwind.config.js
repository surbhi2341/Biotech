export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1210',
        paper: '#F2EFE5',
        'paper-dim': '#E7E3D5',
        teal: { DEFAULT: '#123832', light: '#1B4F46' },
        cyan: { DEFAULT: '#4CE0B3', dim: '#2E8F71' },
        amber: '#E8A33D',
        muted: { DEFAULT: '#8A968F', dark: '#5C6862' },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
