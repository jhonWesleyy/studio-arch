// Exigido pela integração do Tailwind CSS v4 com o Next.js. Não configura tokens nem tema:
// o tema é CSS-first, em src/app/globals.css e src/styles/ (ADR-012).
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
