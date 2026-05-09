// Mock API client
export const client = {
  get: async <T>(url: string): Promise<T> => {
    // Simulate network delay - reduced from 800ms
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`Fetching from: ${url}`);
    
    // In a real app, this would use fetch or axios
    return {} as T;
  }
};
