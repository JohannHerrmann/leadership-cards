import { describe, it, expect } from "vitest";

describe("i18n imports", () => {
  it("react-i18next exposes named exports", async () => {
    const mod = await import("react-i18next");
    expect(typeof mod.initReactI18next).toBe("object"); // plugin instance
    expect(typeof mod.useTranslation).toBe("function");
  });
});
