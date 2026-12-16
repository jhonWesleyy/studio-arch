import { describe, expect, it } from "vitest";
import { pageMetadata, titleWithSiteName } from "./metadata";

describe("pageMetadata (ADR-009; UX §11.3)", () => {
  it("monta título absoluto, descrição, canônica, OpenGraph e Twitter Cards", () => {
    const title = titleWithSiteName("Política de privacidade", "Studio Arch");
    expect(title).toBe("Política de privacidade — Studio Arch");
    expect(
      pageMetadata({ title, description: "D", path: "/privacidade", siteName: "Studio Arch" }),
    ).toEqual({
      title: { absolute: title },
      description: "D",
      alternates: { canonical: "/privacidade" },
      openGraph: {
        type: "website",
        locale: "pt_BR",
        siteName: "Studio Arch",
        title,
        description: "D",
        url: "/privacidade",
      },
      twitter: { card: "summary", title, description: "D" },
    });
  });
});
