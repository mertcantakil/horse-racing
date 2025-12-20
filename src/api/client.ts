import type { Horse, Round, GenerateProgramRequest } from '../shared/models/schemas';

const API_BASE = '/api';
const FETCH_TIMEOUT = 10000; // 10 seconds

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

export async function fetchHorses(seed?: number): Promise<Horse[]> {
  const url = new URL(`${API_BASE}/horses`, window.location.origin);
  if (seed !== undefined) {
    url.searchParams.set('seed', seed.toString());
  }

  console.log('API: Fetching horses from', url.toString());

  try {
    const response = await fetchWithTimeout(url.toString());

    if (!response.ok) {
      throw new Error(`Failed to fetch horses: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('API: Horses fetched successfully', { count: data.length });
    return data;
  } catch (error) {
    console.error('fetchHorses error:', error);
    throw error;
  }
}

export async function generateProgram(request: GenerateProgramRequest): Promise<Round[]> {
  try {
    const response = await fetchWithTimeout(`${API_BASE}/program`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Failed to generate program: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('API: Program generated successfully', { roundsCount: data.length });
    return data;
  } catch (error) {
    console.error('generateProgram error:', error);
    throw error;
  }
}
