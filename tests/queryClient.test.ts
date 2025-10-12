import { describe, it, expect } from "vitest";
import { queryClient } from "@/lib/queryClient";

describe("queryClient alias + instance", () => {
  it("resolves alias and exports a QueryClient instance", () => {
    expect(typeof queryClient).toBe("object");
    // @ts-ignore access internal option to prove it's created
    expect(queryClient.getDefaultOptions().queries?.retry).toBe(1);
  });
});
