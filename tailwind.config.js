/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#228b22',
        'primary-dark': '#16651B',
        'primary-soft': '#EAF6EC',
        ink: '#121714',
        muted: '#6E756F',
        canvas: '#F5F6F3',
        surface: '#FFFFFF',
        line: '#E5E8E3',
        whatsapp: '#25D366',
        amber: '#F5A623',
        danger: '#D64545',
        'bg-light': '#ffffff',
        'bg-dark': '#000000',
        'element-light': '#F0F0F3',
        'element-dark': '#212225',
        'selected-light': '#E0E1E6',
        'selected-dark': '#2E3135',
        'text-secondary-light': '#60646C',
        'text-secondary-dark': '#B0B4BA',
        'border-light': '#e0e0e0',
        'border-dark': '#333333',
      },
      spacing: {
        'tab-inset': '50px',
        'tab-inset-android': '80px',
      },
    },
  },
  plugins: [],
};
