import type { Horse, Round, GenerateProgramRequest } from '../shared/models/schemas';
import { generateHorses, generateProgram as mockGenerateProgram } from '../mocks/mockData';

const API_BASE = '/api';
const FETCH_TIMEOUT = 10 * 1000;

// Check if we're in development mode (Vite dev server)
const isDev = (import.meta as { env?: { MODE?: string } }).env?.MODE === 'development';

function fetchWithTimeout(
  url: string,
  options?: RequestInit,
  timeout = FETCH_TIMEOUT,
): Promise<Response> {
  return Promise.race([
    fetch(url, options),
    new Promise<Response>((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout),
    ),
  ]);
}

export async function fetchHorses(): Promise<Horse[]> {
  // In production or if API fails, use mock data directly
  if (!isDev) {
    console.log('API: Using mock data (production mode)');
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return generateHorses();
  }

  // In development, try to use Vite dev server mock API
  const baseUrl =
    typeof globalThis !== 'undefined' && 'location' in globalThis
      ? (globalThis as unknown as { location: { origin: string } }).location.origin
      : 'http://localhost:3000';
  const url = new URL(`${API_BASE}/horses`, baseUrl);

  console.log('API: Fetching horses from', url.toString());

  try {
    const response = await fetchWithTimeout(url.toString());

    if (!response.ok) {
      throw new Error(`Failed to fetch horses: ${response.statusText}`);
    }

    const data = (await response.json()) as Horse[];
    console.log('API: Horses fetched successfully', { count: data.length });
    return data;
  } catch (error) {
    console.warn('API: Fetch failed, falling back to mock data', error);
    // Fallback to mock data if API fails
    await new Promise((resolve) => setTimeout(resolve, 300));
    return generateHorses();
  }
}

export async function generateProgram(request: GenerateProgramRequest): Promise<Round[]> {
  // In production or if API fails, use mock data directly
  if (!isDev) {
    console.log('API: Using mock data (production mode)');
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { horseIds } = request;
    const horses = generateHorses();
    return mockGenerateProgram(horseIds, horses);
  }

  // In development, try to use Vite dev server mock API
  const baseUrl =
    typeof globalThis !== 'undefined' && 'location' in globalThis
      ? (globalThis as unknown as { location: { origin: string } }).location.origin
      : 'http://localhost:3000';
  const url = `${baseUrl}${API_BASE}/program`;

  try {
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Failed to generate program: ${response.statusText}`);
    }

    const data = (await response.json()) as Round[];
    console.log('API: Program generated successfully', { roundsCount: data.length });
    return data;
  } catch (error) {
    console.warn('API: Fetch failed, falling back to mock data', error);
    // Fallback to mock data if API fails
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { horseIds } = request;
    const horses = generateHorses();
    return mockGenerateProgram(horseIds, horses);
  }
}
