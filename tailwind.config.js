/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      colors: {
        veryDarkMagenta: "hsl(300, 43%, 22%)",
        softPink: "hsl(333, 80%, 67%)",
        lightGrayishMagenta: "hsl(300, 24%, 96%)",
        darkGrayishMagenta: "hsl(303, 10%, 53%)",
        veryDarkGrayishMagenta: "hsl(300, 10%, 23%)",
        paleBlue: "hsl(225, 100%, 94%)",
      },
      fontFamily: {
        sans: ["League Spartan", "sans-serif"],
      },
      backgroundImage: {
        mobileBottom: "url('../images/bg-pattern-bottom-mobile.svg')",
        desktopBottom: "url('../images/bg-pattern-bottom-desktop.svg')",
        mobileTop: "url('../images/bg-pattern-top-mobile.svg')",
        desktopTop: "url('../images/bg-pattern-top-desktop.svg')",
      },
    },
  },
  plugins: [],
};
