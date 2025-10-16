/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#161616",
      },
      fontFamily: {
        inter: ['"Inter"'],
        poppins: ['"Poppins"'],
        worksans: ['"Work Sans"'],
        urbanist: ['Urbanist'],
      },
      screens: {
        sm: "300px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },
  plugins: [],
};
