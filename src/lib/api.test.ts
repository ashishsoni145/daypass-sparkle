import { describe, it, expect } from "vitest";
import { fetchGymById } from "./api";

describe("fetchGymById", () => {
  it("should return the gym when a valid ID is provided", async () => {
    const gym = await fetchGymById("1");
    expect(gym).toBeDefined();
    expect(gym?.id).toBe("1");
    expect(gym?.name).toBe("Iron Loft");
  });

  it("should return undefined when an invalid ID is provided", async () => {
    const gym = await fetchGymById("non-existent-id");
    expect(gym).toBeUndefined();
  });
});
