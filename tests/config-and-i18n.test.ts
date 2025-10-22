import { describe, it, expect } from "vitest";

describe("env/config smoke", () => {
  it("vitest is active (globals available)", () => {
    expect(typeof describe).toBe("function");
  });
});

describe("i18n import", () => {
  it("can import react-i18next and i18n instance", async () => {
    const mod = await import("react-i18next");
    expect(typeof mod.useTranslation).toBe("function");
    const i18n = (await import("@/lib/i18n")).default;
    expect(i18n.isInitialized).toBe(true);
  });
});
