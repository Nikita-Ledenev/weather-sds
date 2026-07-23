import axios from 'axios';
import type { CitySuggestion, OpenMeteoGeoResponse } from '@/types/geocoding';

const geocodingClient = axios.create({
  baseURL: 'https://geocoding-api.open-meteo.com/v1',
  timeout: 10_000,
});

export async function suggestCities(query: string, signal?: AbortSignal): Promise<CitySuggestion[]> {
  const { data } = await geocodingClient.get<OpenMeteoGeoResponse>('/search', {
    params: { name: query.trim(), count: 5, language: 'ru', format: 'json' },
    signal,
  });

  return (data.results ?? []).map((place) => ({
    id: place.id,
    name: place.name,
    region: place.admin1 === place.name ? undefined : place.admin1,
    country: place.country,
    countryCode: place.country_code?.toUpperCase() ?? '',
    lat: place.latitude,
    lon: place.longitude,
  }));
}
