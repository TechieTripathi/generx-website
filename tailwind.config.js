/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Two fonts drawn as siblings: Mona Sans is the human one and carries the
        // page. Hubot Sans is the machine one and carries data and machine output.
        heading: ["'Mona Sans Variable'", 'system-ui', 'sans-serif'],
        body: ["'Mona Sans Variable'", 'system-ui', 'sans-serif'],
        machine: ["'Plain Figures'", "'Hubot Sans Variable'", "'Mona Sans Variable'", 'system-ui', 'sans-serif'],
      },
      colors: {
        // Neutrals come from the brand package: Obsidian, White and Silver
        night: '#0B0D10', // hero, featured project, header, footer
        silver: '#E6EAED', // the page itself
        line: '#C3CAD0', // dividers on silver and white
        // Text
        ink: '#0B0D10',
        slate: '#434B54', // secondary text on light
        fog: '#B8C0C8', // secondary text on night
        // Who does the work. These two colours always mean the same thing:
        // blue = done by a machine, amber = done or checked by a person.
        machine: { DEFAULT: '#125C98', light: '#7CC0EE' },
        person: { DEFAULT: '#B96A00', dark: '#8A4E00', light: '#F0B45E' },
      },
      maxWidth: { page: '80rem', prose: '42rem' },
    },
  },
  plugins: [],
};
