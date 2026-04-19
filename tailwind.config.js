function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variableName}) / ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: withOpacity('--color-cream-50'),
          100: withOpacity('--color-cream-100'),
          200: withOpacity('--color-cream-200'),
          300: withOpacity('--color-cream-300'),
          400: withOpacity('--color-cream-400'),
        },
        coral: {
          50: withOpacity('--color-coral-50'),
          100: withOpacity('--color-coral-100'),
          200: withOpacity('--color-coral-200'),
          300: withOpacity('--color-coral-300'),
          400: withOpacity('--color-coral-400'),
          500: withOpacity('--color-coral-500'),
          600: withOpacity('--color-coral-600'),
          700: withOpacity('--color-coral-700'),
          800: withOpacity('--color-coral-800'),
          900: withOpacity('--color-coral-900'),
        },
        teal: {
          50: withOpacity('--color-teal-50'),
          100: withOpacity('--color-teal-100'),
          200: withOpacity('--color-teal-200'),
          300: withOpacity('--color-teal-300'),
          400: withOpacity('--color-teal-400'),
          500: withOpacity('--color-teal-500'),
          600: withOpacity('--color-teal-600'),
          700: withOpacity('--color-teal-700'),
          800: withOpacity('--color-teal-800'),
          900: withOpacity('--color-teal-900'),
        },
        slate: {
          50: withOpacity('--color-slate-50'),
          100: withOpacity('--color-slate-100'),
          200: withOpacity('--color-slate-200'),
          300: withOpacity('--color-slate-300'),
          400: withOpacity('--color-slate-400'),
          500: withOpacity('--color-slate-500'),
          600: withOpacity('--color-slate-600'),
          700: withOpacity('--color-slate-700'),
          800: withOpacity('--color-slate-800'),
          900: withOpacity('--color-slate-900'),
        },
        // Legacy aliases for backward compatibility during transition
        primary: {
          50: withOpacity('--color-coral-50'),
          100: withOpacity('--color-coral-100'),
          200: withOpacity('--color-coral-200'),
          300: withOpacity('--color-coral-300'),
          400: withOpacity('--color-coral-400'),
          500: withOpacity('--color-coral-500'),
          600: withOpacity('--color-coral-600'),
          700: withOpacity('--color-coral-700'),
          800: withOpacity('--color-coral-800'),
          900: withOpacity('--color-coral-900'),
        },
        accent: {
          50: withOpacity('--color-teal-50'),
          100: withOpacity('--color-teal-100'),
          200: withOpacity('--color-teal-200'),
          300: withOpacity('--color-teal-300'),
          400: withOpacity('--color-teal-400'),
          500: withOpacity('--color-teal-500'),
          600: withOpacity('--color-teal-600'),
          700: withOpacity('--color-teal-700'),
          800: withOpacity('--color-teal-800'),
          900: withOpacity('--color-teal-900'),
        },
        dark: {
          50: '#f6f6f7',
          100: '#e2e3e5',
          200: '#c4c6ca',
          300: '#9fa2a9',
          400: '#7a7e87',
          500: '#5f636c',
          600: '#4b4e56',
          700: '#3e4046',
          800: '#35373c',
          900: '#1a1b1e',
          950: '#0d0e10',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(11, 92, 98, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(11, 92, 98, 0.6)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
