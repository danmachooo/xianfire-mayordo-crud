/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.xian", // 👈 scan all ejs files inside views
    "./public/**/*.js", // if you have frontend js
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
