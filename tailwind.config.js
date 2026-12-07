/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      // Colours come from CSS variables in index.css, so dark mode only swaps the variables
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        soft: 'var(--ink-soft)',
        signal: 'var(--signal)',
        pass: 'var(--pass)',
        fail: 'var(--fail)',
        rule: 'var(--rule)',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '72rem',
        read: '42rem',
      },
    },
  },
  plugins: [],
}
