import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ErrorPage from "./error";
import GlobalError from "./global-error";

// error.tsx e global-error.tsx nunca indexáveis, em qualquer caso de indexação (IM07-55). Não há
// como provocar essas páginas no build de produção sem uma rota de teste, então a prova é aqui; o
// 404 é conferido no Playwright.
vi.mock("@/styles/tokens/fonts", () => ({ fontVariables: "" }));

const props = { error: new Error("teste"), reset: () => {} };

describe("páginas de erro", () => {
  it.each([
    ["error.tsx", ErrorPage],
    ["global-error.tsx", GlobalError],
  ])("%s renderiza meta robots noindex e título", (_file, Page) => {
    const html = renderToStaticMarkup(<Page {...props} />);
    expect(html).toContain('<meta name="robots" content="noindex"/>');
    expect(html).toContain("<title>Algo deu errado</title>");
  });
});
