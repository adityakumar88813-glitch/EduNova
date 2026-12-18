
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        "edu-sa": ["Edu SA Beginner", "cursive"],
        mono: ["Roboto Mono", "monospace"],
      },

      colors: {
        // Dark Brown / Neutral Theme
        richblack: {
          5: "#FFF7F0",
          25: "#F9EBDD",
          50: "#EEDFD2",
          100: "#E8D8CB",
          200: "#C9BDB2",
          300: "#B9A99C",
          400: "#A89A8E",
          500: "#756B63",
          600: "#5B5048",
          700: "#51463E",
          800: "#352D27",
          900: "#29231F",
        },

        // Warm Brown
        richblue: {
          5: "#FFF7F0",
          25: "#F9EBDD",
          50: "#EEDFD2",
          100: "#E8D8CB",
          200: "#C9BDB2",
          300: "#B9A99C",
          400: "#A89A8E",
          500: "#756B63",
          600: "#5B5048",
          700: "#51463E",
          800: "#352D27",
          900: "#29231F",
        },

        // Orange Accent
        orange: {
          5: "#FFF7F0",
          25: "#FFE5D2",
          50: "#FFD0AD",
          100: "#FFB477",
          200: "#FF9A52",
          300: "#F47721",
          400: "#E56513",
          500: "#D85D12",
          600: "#C45D1B",
          700: "#A94B15",
          800: "#853A10",
          900: "#632B0C",
        },

        // Cream Background
        cream: {
          5: "#FFFFFF",
          25: "#FFF7F0",
          50: "#F9EBDD",
          100: "#F3E2D3",
          200: "#EEDFD2",
          300: "#E8D8CB",
          400: "#DCC9B9",
          500: "#C9BDB2",
          600: "#A89A8E",
          700: "#756B63",
          800: "#51463E",
          900: "#352D27",
        },

        // Keep existing green color names for compatibility
        caribbeangreen: {
          5: "#C1FFFD",
          25: "#8F3FDE",
          50: "#44E4BF",
          100: "#06D6A0",
          200: "#05BF8F",
          300: "#05A77B",
          400: "#049069",
          500: "#037957",
          600: "#026144",
          700: "#014A32",
          800: "#01321F",
          900: "#001B0D",
        },

        // Keep existing brown color names for compatibility
        brown: {
          5: "#FFF4C4",
          25: "#FFE395",
          50: "#FFD166",
          100: "#E7BC5B",
          200: "#CFA64E",
          300: "#B89F44",
          400: "#A07C39",
          500: "#88662D",
          600: "#705122",
          700: "#593C17",
          800: "#41260C",
          900: "#291103",
        },
      },
    },
  },

  plugins: [],
};
