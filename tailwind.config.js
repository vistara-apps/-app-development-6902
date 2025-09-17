/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 20% 98%)',
        foreground: 'hsl(220 20% 15%)',
        muted: 'hsl(220 20% 50%)',
        'muted-foreground': 'hsl(220 20% 50%)',
        accent: 'hsl(150 60% 45%)',
        primary: 'hsl(220 80% 50%)',
        surface: 'hsl(0 0% 100%)',
        success: 'hsl(150 60% 45%)',
        warning: 'hsl(45 100% 50%)',
        destructive: 'hsl(0 84% 60%)',
        border: 'hsl(220 13% 91%)',
        input: 'hsl(220 13% 91%)',
        ring: 'hsl(220 80% 50%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
        xl: '16px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        float: '0 8px 24px hsla(220, 20%, 15%, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}