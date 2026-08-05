import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility function", () => {
  it("should merge basic class names", () => {
    expect(cn("class1", "class2")).toBe("class1 class2");
  });

  it("should resolve conflicting tailwind classes", () => {
    expect(cn("p-4 text-red-500", "p-8")).toBe("text-red-500 p-8");
  });

  it("should handle conditional classes", () => {
    const isTrue = true;
    const isFalse = false;
    expect(cn("text-lg", isTrue && "font-bold", isFalse && "hidden", null, undefined)).toBe(
      "text-lg font-bold",
    );
  });

  it("should handle array and object inputs", () => {
    expect(cn(["p-2", "m-2"], { "bg-blue-500": true, "bg-red-500": false }, "text-white")).toBe(
      "p-2 m-2 bg-blue-500 text-white",
    );
  });

  it("should correctly handle tailwind merge specific edge cases", () => {
    // twMerge specific behavior: handles sizing/spacing overrides
    expect(cn("w-1/2", "w-full")).toBe("w-full");
    expect(cn("pt-2 pb-2", "py-4")).toBe("py-4");
  });
});
