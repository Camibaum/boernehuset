/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
      },

      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },

      spacing: {
        gutter: "var(--page-gutter)",
        section: "var(--section-spacing)",
        "grid-gap": "var(--grid-gap)",
      },

      maxWidth: {
        content: "var(--content-max-width)",
      },
    },
  },

  plugins: [],
};
