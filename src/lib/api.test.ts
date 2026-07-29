import { describe, it, expect } from 'vitest';
import { fetchGymById } from './api';

describe('fetchGymById', () => {
  it('should return the correct gym when given a valid ID', async () => {
    const gym = await fetchGymById('1');
    expect(gym).toBeDefined();
    expect(gym?.id).toBe('1');
    expect(gym?.name).toBe('Iron Loft');
  });

  it('should return undefined when given an invalid ID', async () => {
    const gym = await fetchGymById('invalid-id-999');
    expect(gym).toBeUndefined();
  });
});
