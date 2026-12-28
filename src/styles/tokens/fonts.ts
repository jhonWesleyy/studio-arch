import localFont from "next/font/local";

// Fontes servidas localmente (IM07-16, IM07-28): arquivos variáveis do Fontsource (OFL-1.1),
// subconjunto latin (U+0000–00FF, cobre o pt-BR), eixo de peso 200–900. next/font gera a fonte
// substituta com métricas ajustadas, para evitar CLS na troca. Pilha resultante em semantic.css.
// As custom properties definidas aqui são primitivas (nível de valor literal: o nome da família).

export const sourceSerif4 = localFont({
  src: [
    {
      path: "../../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2",
      weight: "200 900",
      style: "normal",
    },
    // Itálico desenhado, usado no fecho do Manifesto; sem ele o navegador inclina a romana.
    {
      path: "../../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--primitive-font-source-serif-4",
  // TC-04: fonte substituta ajustada (Times New Roman) antes de Georgia, serif.
  adjustFontFallback: "Times New Roman",
});

export const sourceSans3 = localFont({
  src: "../../../node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2",
  weight: "200 900",
  style: "normal",
  display: "swap",
  variable: "--primitive-font-source-sans-3",
  // Arial ajustada: já é a primeira alternativa da pilha aprovada (§6.1).
  adjustFontFallback: "Arial",
});

export const fontVariables = `${sourceSerif4.variable} ${sourceSans3.variable}`;
