import { describe, it, expect } from "vitest";
import { queryClient } from "@/lib/queryClient";
describe("queryClient alias + instance", function () {
    it("resolves alias and exports a QueryClient instance", function () {
        var _a;
        expect(typeof queryClient).toBe("object");
        // @ts-ignore access internal option to prove it's created
        expect((_a = queryClient.getDefaultOptions().queries) === null || _a === void 0 ? void 0 : _a.retry).toBe(1);
    });
});
