import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility", () => {
  it("merges basic classes correctly", () => {
    expect(cn("class1", "class2")).toBe("class1 class2");
  });

  it("handles conditional classes correctly", () => {
    const isTrue = true;
    const isFalse = false;
    expect(cn("class1", isTrue && "class2", isFalse && "class3")).toBe("class1 class2");
  });

  it("resolves conflicting tailwind classes correctly", () => {
    // text-white and text-black conflict, tailwind-merge should pick the latter
    expect(cn("text-white", "text-black")).toBe("text-black");
    // p-2 and p-4 conflict
    expect(cn("p-2", "p-4")).toBe("p-4");
    // mx-2 and m-4 conflict (m-4 overrides mx-2)
    expect(cn("mx-2", "m-4")).toBe("m-4");
  });

  it("merges arrays and objects correctly via clsx", () => {
    expect(cn(["class1", "class2"], { class3: true, class4: false })).toBe("class1 class2 class3");
  });

  it("handles undefined, null, and empty strings gracefully", () => {
    expect(cn("class1", undefined, null, "", "class2")).toBe("class1 class2");
  });
});
