import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchGyms, fetchGymById } from "./api";

describe("api", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("fetchGyms", () => {
    it("should return the list of gyms after a delay", async () => {
      const promise = fetchGyms();

      // Advance time to resolve the promise
      vi.runAllTimers();

      const gyms = await promise;
      expect(gyms).toBeInstanceOf(Array);
      expect(gyms.length).toBeGreaterThan(0);
      expect(gyms[0]).toHaveProperty("id");
      expect(gyms[0]).toHaveProperty("name");
    });
  });

  describe("fetchGymById", () => {
    it("should return the correct gym for a valid ID after a delay", async () => {
      const promise = fetchGymById("1");

      vi.runAllTimers();

      const gym = await promise;
      expect(gym).toBeDefined();
      expect(gym?.id).toBe("1");
      expect(gym?.name).toBe("Iron Loft");
    });

    it("should return undefined for an invalid ID", async () => {
      const promise = fetchGymById("999");

      vi.runAllTimers();

      const gym = await promise;
      expect(gym).toBeUndefined();
    });
  });
});
