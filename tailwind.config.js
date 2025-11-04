/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'script': ['Great Vibes', 'cursive'],
        'serif': ['Cormorant Garamond', 'serif'],
        'sans': ['Poppins', 'sans-serif'],
      },
      colors: {
        'brand-bg': '#2d3748',
        'brand-card': 'rgba(45, 55, 72, 0.6)',
        'brand-text': '#E2E8F0',
        'brand-text-light': '#A0AEC0',
        'brand-primary': '#a2a1d9',
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1542859840-a3d2c603651d?q=80&w=2187&auto=format&fit=crop')",
      }
    },
  },
  plugins: [],
}
