import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'
import typography from '@tailwindcss/typography'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"PPNeueMontreal"', ...defaultTheme.fontFamily.sans]
      },
      aspectRatio: {
        '4/3': '4 / 3',
        '3/4': '3 / 4'
      },
      width: {
        '168': '42rem',
        '180': '45rem'
      }
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '2rem',
        md: '0rem'
      },
      screens: {
        lg: '42rem'
      }
    }
  },
  plugins: [
    typography,
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('tailwindcss-inner-border')
  ]
}
export default config
