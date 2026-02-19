/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        netflixRed: "#E50914",
      },
      boxShadow: {
        "movie-hover": "0 20px 25px -5px rgba(0,0,0,0.7)",
      },
    },
  },
  plugins: [],
};

