import { describe, it, expect } from "vitest";
import { renderErrorPage } from "./error-page";

describe("renderErrorPage", () => {
  it("should return a valid HTML string", () => {
    const result = renderErrorPage();
    expect(result).toContain("<!doctype html>");
    expect(result).toContain('<html lang="en">');
    expect(result).toContain("</html>");
  });

  it("should contain the expected title and text content", () => {
    const result = renderErrorPage();
    expect(result).toContain("<title>This page didn't load</title>");
    expect(result).toContain("<h1>This page didn't load</h1>");
    expect(result).toContain(
      "<p>Something went wrong on our end. You can try refreshing or head back home.</p>",
    );
  });

  it("should contain the necessary actions", () => {
    const result = renderErrorPage();
    expect(result).toContain(
      '<button class="primary" onclick="location.reload()">Try again</button>',
    );
    expect(result).toContain('<a class="secondary" href="/">Go home</a>');
  });

  it("should contain styling", () => {
    const result = renderErrorPage();
    expect(result).toContain("<style>");
    expect(result).toContain("body { font: 15px/1.5 system-ui");
    expect(result).toContain("</style>");
  });
});
