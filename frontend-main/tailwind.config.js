import { heroui } from '@heroui/theme'
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/components/(accordion|card|checkbox|date-input|divider|dropdown|input|modal|pagination|popover|progress|radio|toggle|table|tabs|toast|ripple|form|menu|button|spinner|spacer).js"
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#4F46E5',
        'brand-purple': '#8B5CF6',
        'brand-pink': '#EC4899',
      },
      screens: {
        'xs': '320px',
        '2.5xl':'1918px',
        '3xl': '1936px', // or whatever value you want
      },
      // fontFamily: {
      //   sans: ['Inter', 'sans-serif'],
      //   Causten: ['Causten', 'sans-serif']
      // },

      
      fontFamily: {
        Causten: ["Causten", "sans-serif"], // add your font here
      },
    
      boxShadow: {
        'card': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-purple-radial':'linear-gradient(135deg, #7280FF 0%, #C381F2 49.9%, #F95B5F 100%)'
      },
      keyframes: {
        'bounce-mini': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        'bounce-mini': 'bounce-mini 0.5s ease-in-out'
      }
    },
  },
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: "#605BFF",
              // ...other shades if needed
            },
          },
        },
        
        theme: {
    extend: {
      keyframes: {
        pulseScale: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
        ripple: {
          "0%": { transform: "scale(1)", opacity: "0.4" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
      },
      animation: {
        "pulse-scale": "pulseScale 1.5s infinite ease-in-out",
        ripple: "ripple 2.5s infinite ease-out",
      },
    },
  },
      },
    }),
  ],
};