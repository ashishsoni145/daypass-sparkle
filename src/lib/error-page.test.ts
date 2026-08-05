import { describe, it, expect } from "vitest";
import { renderErrorPage } from "./error-page";

describe("renderErrorPage", () => {
  it("should return a valid HTML string for the error page", () => {
    const html = renderErrorPage();

    expect(typeof html).toBe("string");
    expect(html).toContain("<!doctype html>");
    expect(html).toContain("<html lang=\"en\">");
    expect(html).toContain("<title>This page didn't load</title>");
    expect(html).toContain("Something went wrong on our end.");
    expect(html).toContain("location.reload()");
    expect(html).toContain("href=\"/\"");
  });
});
