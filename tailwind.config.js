/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Synthwave color palette
        neon: {
          pink: '#ff2a6d',
          cyan: '#01b9ff',
          purple: '#c33bff',
          green: '#05ffa1',
          yellow: '#ffd23f',
          orange: '#ff6b1a',
        },
        dark: {
          bg: '#0a0a0f',
          surface: '#151520',
          card: '#1a1a2e',
          border: '#2a2a3e',
        },
        grid: {
          line: '#2a2a3e',
          bright: '#3a3a5e',
        }
      },
      backgroundImage: {
        'synthwave-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #151520 25%, #1a1a2e 50%, #2a1a3e 75%, #3a1a4e 100%)',
        'neon-gradient': 'linear-gradient(90deg, #ff2a6d 0%, #c33bff 50%, #01b9ff 100%)',
        'cyber-grid': 'linear-gradient(rgba(1, 185, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(1, 185, 255, 0.1) 1px, transparent 1px)',
      },
      animation: {
        'neon-pulse': 'neonPulse 2s ease-in-out infinite alternate',
        'cyber-flicker': 'cyberFlicker 0.15s infinite linear alternate',
        'scan-line': 'scanLine 2s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        neonPulse: {
          '0%': { 
            boxShadow: '0 0 5px #ff2a6d, 0 0 10px #ff2a6d, 0 0 15px #ff2a6d, 0 0 20px #ff2a6d' 
          },
          '100%': { 
            boxShadow: '0 0 2px #ff2a6d, 0 0 5px #ff2a6d, 0 0 8px #ff2a6d, 0 0 12px #ff2a6d' 
          }
        },
        cyberFlicker: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0.95' }
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        'cyber': ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon-pink': '0 0 10px #ff2a6d, 0 0 20px #ff2a6d, 0 0 30px #ff2a6d',
        'neon-cyan': '0 0 10px #01b9ff, 0 0 20px #01b9ff, 0 0 30px #01b9ff',
        'neon-purple': '0 0 10px #c33bff, 0 0 20px #c33bff, 0 0 30px #c33bff',
        'cyber': '0 0 20px rgba(1, 185, 255, 0.3)',
      }
    },
  },
  plugins: [],
}