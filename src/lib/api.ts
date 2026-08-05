import { mockGyms } from "./mock-data";

export interface Gym {
  id: string;
  name: string;
  city: string;
  price: number;
  rating: number;
  tag: string;
  images: string[];
  amenities: string[];
  description: string;
}

export const fetchGyms = async (): Promise<Gym[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  return mockGyms;
};

export const fetchGymById = async (id: string): Promise<Gym | undefined> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockGyms.find((g) => g.id === id);
};
