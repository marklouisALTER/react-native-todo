/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: [
      "./App.{js,jsx,ts,tsx}",
      "./index.{js,jsx,ts,tsx,html}",
      "./app/**/*.{js,jsx,ts,tsx,html}",
      // "./**/*.{js,jsx,ts,tsx}",                    // ensure all tsx files are covered
      // "./node_modules/nativewind/**/*.js"          // include nativewind internals
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#1DA1F2',
        secondary: '#14171A',
      },
      fontFamily: {
        // inter
        primary: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}