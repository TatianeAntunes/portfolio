/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "dark-body": "#0C0D14",
        "dark-header": "#1A1B28",
        "pink-dark": "#b026ff6b",
        "first-color": "#b026ff",
        "color-pink": "#6d28d9",
        "second-color": "#89fffd",
        white: "#DEDEEA",
        "dark-blue-200": "#372dc9",
        "dark-purple": "hsl(245,75%,52%)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      animation: {
        "slide-down": "slideDown .6s ease-out",
        "fade-in-left": "fadeInLeft .6s ease-out .2s both",
        "fade-in-up": "fadeInUp .6s ease-out",
        float: "float 2s ease-in-out infinite",
        "fade-in": "fadeIn .5s ease-in-out",
      },
      keyframes: {
        slideDown: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
