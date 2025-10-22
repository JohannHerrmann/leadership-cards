import { describe, it, expect } from "vitest";
describe("env sanity", function () {
    it("has import.meta (vite env)", function () {
        expect(typeof import.meta).toBe("object");
    });
});
