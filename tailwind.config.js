module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      transitionProperty: {
        'opacity-bg': 'background-color, opacity'
      }
    }
  },
  plugins: []
};

