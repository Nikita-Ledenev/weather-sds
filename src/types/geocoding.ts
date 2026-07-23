export interface OpenMeteoPlace {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  population?: number;
}

export interface OpenMeteoGeoResponse {
  results?: OpenMeteoPlace[];
}

export interface CitySuggestion {
  id: number;
  name: string;
  region?: string;
  country?: string;
  countryCode: string;
  lat: number;
  lon: number;
}
