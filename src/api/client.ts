import type { Horse, Round, GenerateProgramRequest } from '../shared/models/schemas';

const API_BASE = '/api';
const FETCH_TIMEOUT = 10 * 1000;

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
    console.error('fetchHorses error:', error);
    throw error;
  }
}

export async function generateProgram(request: GenerateProgramRequest): Promise<Round[]> {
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
    console.error('generateProgram error:', error);
    throw error;
  }
}
