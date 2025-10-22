import { describe, it, expect } from "vitest";

describe("env sanity", () => {
  it("has import.meta (vite env)", () => {
    expect(typeof import.meta).toBe("object");
  });
});
