import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const surfaces = [
  "index.html",
  "styles/styles.css",
  "data/products.ts",
  "components/layout/Navbar.tsx",
  "components/layout/Footer.tsx",
  "sections/Hero/Hero.tsx",
  "sections/Products/ProductSection.tsx",
  "metadata.json",
  "components/auth/LoginPage.tsx",
  "components/feedback/SplashScreen.tsx",
  "pages/legal/TermsPage.tsx",
];

const banned = [
  "neon-streak",
  "pulse-glow",
  "glassmorphism",
  "#ff00ff",
  "#00f0ff",
  "linear-gradient(180deg, #1a0000",
  "bg-[#0a0a0a]",
  "invert(90%)",
];

describe("identidade visual clean", () => {
  it("mantém branco, preto e azul sem voltar ao visual escuro com brilho", () => {
    for (const surface of surfaces) {
      const content = readFileSync(join(root, surface), "utf8").toLowerCase();
      for (const pattern of banned) {
        expect(content, `${surface} não deve conter ${pattern}`).not.toContain(
          pattern,
        );
      }
    }
  });

  it("não volta à identidade anterior", () => {
    for (const surface of surfaces) {
      const content = readFileSync(join(root, surface), "utf8").toLowerCase();
      expect(content, `${surface} sem marca anterior`).not.toContain("mansão");
      expect(content, `${surface} sem marca anterior`).not.toContain("maromba");
      expect(content, `${surface} sem marca anterior`).not.toContain("mansao");
    }
    expect(readFileSync(join(root, "index.html"), "utf8")).toContain(
      "MostraLoja",
    );
  });

  it("respeita movimento reduzido", () => {
    const css = readFileSync(join(root, "styles/styles.css"), "utf8");
    expect(css).toContain("prefers-reduced-motion");
    const hero = readFileSync(join(root, "sections/Hero/Hero.tsx"), "utf8");
    expect(hero).toContain("prefers-reduced-motion");
  });
});
