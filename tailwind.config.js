export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        accent: "#00ADB5",
        dark: "#121212",
        light: "#F8F8F8",
      },
    },
  },
  plugins: [],
};
