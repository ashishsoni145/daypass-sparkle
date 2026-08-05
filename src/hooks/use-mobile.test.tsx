// @vitest-environment happy-dom
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useIsMobile } from "./use-mobile";

describe("useIsMobile", () => {
  let matchMediaMock: ReturnType<typeof vi.fn>;
  let matchMediaEventListeners: Record<string, ((e: Event) => void)[]> = {};

  beforeEach(() => {
    matchMediaEventListeners = {};

    // Default window width
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1024,
    });

    matchMediaMock = vi.fn().mockImplementation((query) => {
      return {
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn((event, callback) => {
          if (!matchMediaEventListeners[event]) {
            matchMediaEventListeners[event] = [];
          }
          matchMediaEventListeners[event].push(callback);
        }),
        removeEventListener: vi.fn((event, callback) => {
          if (matchMediaEventListeners[event]) {
            matchMediaEventListeners[event] = matchMediaEventListeners[event].filter(
              (cb) => cb !== callback,
            );
          }
        }),
        dispatchEvent: vi.fn(),
      };
    });

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: matchMediaMock,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should return false when window width is greater than or equal to mobile breakpoint", () => {
    Object.defineProperty(window, "innerWidth", { value: 1024, writable: true });

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("should return true when window width is less than mobile breakpoint", () => {
    Object.defineProperty(window, "innerWidth", { value: 500, writable: true });

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("should update when window width changes across the breakpoint", () => {
    Object.defineProperty(window, "innerWidth", { value: 1024, writable: true });

    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    // Simulate window resize
    act(() => {
      Object.defineProperty(window, "innerWidth", { value: 500, writable: true });
      // Trigger the event listener that the hook registered
      if (matchMediaEventListeners["change"]) {
        matchMediaEventListeners["change"].forEach((cb) => cb(new Event("change")));
      }
    });

    expect(result.current).toBe(true);
  });

  it("should clean up event listener on unmount", () => {
    const { unmount } = renderHook(() => useIsMobile());

    expect(matchMediaEventListeners["change"].length).toBe(1);

    unmount();

    expect(matchMediaEventListeners["change"].length).toBe(0);
  });
});
