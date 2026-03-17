/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b', // zinc-950
        foreground: '#fafafa', // zinc-50
        card: '#18181b',       // zinc-900
        border: '#27272a',     // zinc-800
        primary: '#3b82f6',    // blue-500
        primaryGlow: 'rgba(59, 130, 246, 0.5)',
        accent: '#8b5cf6',     // violet-500
        success: '#10b981',    // emerald-500
        warning: '#f59e0b',    // amber-500
        destructive: '#ef4444',// red-500
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
