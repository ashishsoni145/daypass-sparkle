// @vitest-environment happy-dom
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { consumeLastCapturedError } from "./error-capture";

describe("error-capture", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    // clear the last error after each test to avoid test pollution
    while (consumeLastCapturedError() !== undefined) {
      // no-op
    }
  });

  it("should return undefined initially", () => {
    expect(consumeLastCapturedError()).toBeUndefined();
  });

  it("should capture an error from the error event", () => {
    const error = new Error("test error");
    const event = new ErrorEvent("error", { error });
    globalThis.dispatchEvent(event);

    const capturedError = consumeLastCapturedError();
    expect(capturedError).toBe(error);
  });

  it("should clear the captured error after consuming it", () => {
    const error = new Error("test error 2");
    const event = new ErrorEvent("error", { error });
    globalThis.dispatchEvent(event);

    // Consume it once
    expect(consumeLastCapturedError()).toBe(error);

    // Second consume should yield undefined
    expect(consumeLastCapturedError()).toBeUndefined();
  });

  it("should capture unhandledrejection event reason", () => {
    const reason = new Error("promise rejection");

    // Polyfill PromiseRejectionEvent if it doesn't exist in happy-dom
    class MockPromiseRejectionEvent extends Event {
      reason: unknown;
      promise: Promise<unknown>;
      constructor(type: string, options: { reason: unknown; promise: Promise<unknown> }) {
        super(type);
        this.reason = options.reason;
        this.promise = options.promise;
      }
    }

    const event = new MockPromiseRejectionEvent("unhandledrejection", {
      reason,
      promise: Promise.reject(reason).catch(() => {
        // avoid unhandled rejection in node
      }),
    });

    globalThis.dispatchEvent(event);

    const capturedError = consumeLastCapturedError();
    expect(capturedError).toBe(reason);
  });

  it("should return undefined if TTL expires", () => {
    const error = new Error("expired error");
    const event = new ErrorEvent("error", { error });
    globalThis.dispatchEvent(event);

    // Advance time by slightly more than TTL_MS (5000)
    vi.advanceTimersByTime(5001);

    const capturedError = consumeLastCapturedError();
    expect(capturedError).toBeUndefined();
  });
});
